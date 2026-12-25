const count = document.querySelector('#count');
let value = 0;
function render() {
  count.textContent = value.toLocaleString('fa-IR');
}
document.querySelector('#add').onclick = () => {
  value++;
  render();
};
