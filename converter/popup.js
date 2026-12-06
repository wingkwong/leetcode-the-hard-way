let meta;

chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  if (tabs.length > 0 && tabs[0].id) {
    requestExtract(tabs[0].id, (data) => {
      meta = data;
      renderMarkdown();
    });
  }
});

const tabs = document.querySelectorAll('.btn-tab');
const $btnMD = document.querySelector('.btn-md');
const $btnJSON = document.querySelector('.btn-json');
const $textarea = document.querySelector('.txt');

$btnMD.onclick = renderMarkdown;
$btnJSON.onclick = renderJSON;

function requestExtract(tabId, callback) {
  chrome.tabs.sendMessage(tabId, { type: 'extract' }, (data) => {
    const error = chrome.runtime.lastError;
    if (!error) {
      callback(data);
      return;
    }

    chrome.scripting.executeScript(
      {
        target: { tabId },
        files: ['content.js'],
      },
      () => {
        const injectError = chrome.runtime.lastError;
        if (injectError) {
          console.warn(injectError.message);
          callback(null);
          return;
        }

        chrome.tabs.sendMessage(tabId, { type: 'extract' }, (retryData) => {
          const retryError = chrome.runtime.lastError;
          if (retryError) {
            console.warn(retryError.message);
            callback(null);
            return;
          }
          callback(retryData);
        });
      },
    );
  });
}

function renderMarkdown() {
  tabs.forEach(($tab) => $tab.classList.remove('active'));
  $btnMD.classList.add('active');

  if (!meta) {
    $textarea.value = '';
    return;
  }

  /* -------------------------------------------------------- *\
     Front Matter
  \* -------------------------------------------------------- */

  let frontMatter = '';

  frontMatter += `title: 'LeetCode XXXX - XXXXXXX'\n`;
  frontMatter += `description: 'TBC'\n`;
  frontMatter += `tags: ['XXX']\n`;

  if (meta.topics.length > 0) {
    frontMatter += `tags: [`;
    meta.topics.forEach((t) => (frontMatter += `${t.title}, `));
    frontMatter = frontMatter.slice(0, -2);
    frontMatter += `]\n`;
  }

  if (frontMatter) {
    frontMatter = `---\n${frontMatter}---\n\n`;
  }

  /* -------------------------------------------------------- *\
     Markdown Content
  \* -------------------------------------------------------- */

  let content = '';

  content += `# ${meta.title.replace('.', ' -')} (${meta.difficulty}) \n\n`;

  if (meta.problem) {
    content += `## Problem Link\n\n`;
    content += `${meta.href}\n\n`;
    content += `## Problem Statement\n\n`;
    content += `${meta.problem}\n\n`;
    content += `## Approach 1: TBC\n\n`;
    content += `<Tabs>\n`;
    content += `<TabItem value="py" label="Python">\n`;
    content += `<SolutionAuthor name="@wkw"/>\n\n`;
    content += '```py\n';
    content += '\n';
    content += '```\n\n';
    content += `</TabItem>\n`;
    content += `</Tabs>`;
  }

  $textarea.value = frontMatter + content;
  $textarea.focus();
  $textarea.select();
}

function renderJSON() {
  tabs.forEach(($tab) => $tab.classList.remove('active'));
  $btnJSON.classList.add('active');

  if (!meta) {
    $textarea.value = '';
    return;
  }

  try {
    $textarea.value = JSON.stringify(meta, null, '  ');
    $textarea.focus();
    $textarea.select();
  } catch (e) {
    console.warn(e);
  }
}
