document.getElementById('addbtn').addEventListener('click', function () {
  const Input = document.getElementById('Input');
  const Text = Input.value.trim();

  if (Text === '') return;

  const li = document.createElement('li');
  li.textContent = Text;
  li.addEventListener('click', function () {
    li.style.background = '#d4edda';
  });
  li.addEventListener('dblclick', function () {
    li.remove();
  });
  document.getElementById('List').appendChild(li);
  Input.value = '';
});
