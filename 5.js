const categories = [];

function onEdit(index) {
  document.getElementById('name').value = categories[index].name;
  document.getElementById('price').value = categories[index].price;
  document.getElementById('index').value = index;
  document.getElementById('btnsubmit').innerText = 'Update';
}

function onSubmit() {
  console.log("Submiting")
  const category = {};
  const name = document.getElementById('name').value;
  const price = document.getElementById('price').value;
  const index = document.getElementById('index').value;
  const buttonText = document.getElementById('btnsubmit').innerText;

  document.getElementById('name').value = "";
  document.getElementById('price').value = "";

  category.name = name;
  category.price = price; 

  if (buttonText === 'Submit') {
    categories.push(category);
  } else {
    categories[index] = category;
    document.getElementById('btnsubmit').innerText = 'Submit';
  }
getList();
}

getList();  

function getList() {
  let listBuilderHtml = `<table>
    <tr><th>Sr No</th><th>Name</th><th>Price</th><th>Action</th></tr>`;

  for (let i = 0; i < categories.length; i++) {
    listBuilderHtml += `
      <tr>
        <td>${i + 1}</td>
        <td>${categories[i].name}</td>
        <td>${categories[i].price}</td>
        <td>
          <button onclick='onEdit(${i})'>Edit</button>
          <button onclick='onDelete(${i})'>Delete</button>
        </td>
      </tr>`;
  }

  listBuilderHtml += '</table>';
  document.getElementById('listTable').innerHTML = listBuilderHtml;
}

 
function onDelete(index) {
  categories.splice(index, 1);
  getList();
  showProducts2();
}


function showProducts2() {
  const grid = document.getElementById('products2Grid');
  grid.innerHTML = '';

  for (let i = 0; i < categories.length; i++) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <p><span class="highlight">Product :</span> ${categories[i].name}</p>
      <p><span class="highlight">Price :</span> ${categories[i].price}</p>
    `;
    grid.appendChild(card);
  }
}


const navAdd = document.getElementById('navAdd');
const navShow1 = document.getElementById('navShow1');
const navShow2 = document.getElementById('navShow2');


navAdd.onclick = () => showSection('addSection', navAdd);
navShow1.onclick = () => { showSection('showSection1', navShow1); getList(); };
navShow2.onclick = () => { showSection('showSection2', navShow2); showProducts2(); };


function showSection(sectionId, activeNav) {
  document.querySelectorAll('section').forEach(sec => sec.classList.remove('active-section'));
  document.getElementById(sectionId).classList.add('active-section');
  document.querySelectorAll('nav div').forEach(nav => nav.classList.remove('active'));
  activeNav.classList.add('active');
}