let input = document.querySelector('.input');
let add = document.querySelector('.add');
let edit = document.querySelectorAll('.edit');
let names = document.querySelector('.name');
let listofNames = JSON.parse(localStorage.getItem('user'));
function ii() {
    if (input.value.trim().length != 0) {
        listofNames.push(input.value);
    }
    let html = '';
    listofNames.forEach(Name => {
        html += `
            <div>
                <span class = 'name'>${Name}</span>
                <button class="edit">Edit</button>
                <button class="remove">Remove</button>
            </div>`
    });
    document.querySelector('.container1').innerHTML = html;
    input.value = '';
    localStorage.setItem('user', JSON.stringify(listofNames));
}
ii();
add.addEventListener('click', () => {
    ii()
});

document.querySelector('.container1').addEventListener('click', (e) => {
    const nameText = e.target.parentElement.querySelector('.name').textContent;
    if (e.target.innerHTML === 'Remove') {
        e.target.parentElement.remove();
        listofNames = listofNames.filter(n => n !== nameText);
    };
    if (e.target.innerHTML === 'Edit') {
        input.value = nameText;
        listofNames = listofNames.filter(n => n !== nameText);
    }
});
