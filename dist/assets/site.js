const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-main');
function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('is-open');
}
menuButton.addEventListener('click', () => {
  const expanded = navigation.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(expanded));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
    closeMenu();
    menuButton.focus();
  }
});
matchMedia('(min-width: 731px)').addEventListener('change', event => {
  if (event.matches) closeMenu();
});
const form = document.querySelector('#enquiry-form');
if (form) {
  const topicSelect = document.querySelector('#enquiry-topic');
  const requestedTopic = new URLSearchParams(location.search).get('topic');
  if (requestedTopic && Array.from(topicSelect.options).some(option => option.value === requestedTopic)) {
    topicSelect.value = requestedTopic;
  }
  const status = document.querySelector('#enquiry-status');
  const downloadButton = document.querySelector('#download-enquiry');
  const copyButton = document.querySelector('#copy-enquiry');
  function enquiryText() {
    const fields = new FormData(form);
    return [
      'SellersKing Infotech enquiry',
      '',
      'Name: ' + fields.get('name').trim(),
      'Email: ' + fields.get('email').trim(),
      'Topic: ' + topicSelect.selectedOptions[0].text,
      '',
      fields.get('message').trim(),
    ].join('\n');
  }
  function downloadEnquiry() {
    const blob = new Blob([enquiryText()], {type: 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'sellersking-enquiry.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = 'Enquiry downloaded.';
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    const topic = topicSelect.selectedOptions[0].text;
    const subject = encodeURIComponent('SellersKing Infotech enquiry: ' + topic);
    const body = encodeURIComponent(enquiryText());
    location.href = 'mailto:' + form.dataset.email + '?subject=' + subject + '&body=' + body;
    status.textContent = 'Your email app can open this draft. You can also copy or download it below.';
  });
  copyButton.addEventListener('click', async () => {
    if (!form.reportValidity()) return;
    try {
      await navigator.clipboard.writeText(enquiryText());
      status.textContent = 'Enquiry copied to your clipboard.';
    } catch {
      downloadEnquiry();
    }
  });
  downloadButton.addEventListener('click', () => {
    if (form.reportValidity()) downloadEnquiry();
  });
}
