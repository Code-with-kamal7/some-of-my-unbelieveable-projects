function openModal() {
  const modal = document.getElementById('modal');
  modal.style.display = 'flex';
}

function closeModal() {
  document.getElementById('modal').style.display = 'none';
}

document.addEventListener('click', function(event) {
  const modal = document.getElementById('modal');
  if (event.target === modal) {
    closeModal();
  }
});
  function toggleModal() {
    const modal = document.getElementById('modal');
    modal.classList.toggle('show');
  }
  function switchTab(buttons) {
    const tabs = document.querySelectorAll('.active')
    tabs.forEach(tab => tab.classList.remove('active'));
    buttons.classList.add('active');

    const indicator = document.getElemenmtByID('Tab Indicator');
    indicator.style.width = '${buttons.offsetWidth}px';
    indicator.style.left = '${buttons.offsetLeft}px';
  }
  window.onload = () => {
    const indicator = document.getElementById('tabindicator');
    indicator.style.width = '${activeTab.offsetWidth}px';
    indicator.style.left = '${activeTab.offsetLeft}px';
  }

