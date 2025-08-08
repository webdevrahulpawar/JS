// let inputTextField = document.querySelector("#username");
// let btn = document.querySelector("#addUser");
// let records = document.querySelector("#records");

// let userData = [];
// let edit_id = null;
// btn.onclick = () => {
//     let name = inputTextField.value;
//     if (edit_id != null) {
//         userData.splice(edit_id, 1, {
//             'username': name,
//         })
//         edit_id=null;
//         btn.innerText = 'add user';
//     } else {
//         userData.push({
//             "username": name,
//         });
//     }
//     saveData(userData);
//     inputTextField.value = ''
// };
// function saveData(userData) {
//     //   console.log(userData);
//     let strData = JSON.stringify(userData);
//     // console.log(strData)
//     localStorage.setItem("username", strData);
//     displayData()
//     inputTextField.value = ' '
// }
// let getData = localStorage.getItem("username");
// if (getData != null) {
//     userData = JSON.parse(getData);
// }
// //  console.log(userData)

// function displayData() {
//     let data = " ";
//     userData.forEach((items, i) => {
//         // console.log(items);
//         data += `<tr>
//                   <td scope="col">${i + 1}</td>
//                   <td scope="col" id="name">${items.username}</td>
//                   <td scope="col">
//           <button onclick = "editData(${i})" >Edit</button>
//           <button onclick = "removeData(${i})">Delete</button>
//                   </td>
//                 </tr>`;

//         // console.log(data)
//     }
//     );
//     records.innerHTML = data;

// }
// displayData();

// function removeData(id) {
//     // console.log(id)
//     userData.splice(id, 1)
//     saveData(userData)
//     displayData();
// }
// function editData(id) {
//     edit_id = id;
//     inputTextField.value = userData[id].username;
//     btn.innerText = 'update user'
// }

let inputTextField = document.querySelector("#username");
let addUserBtn = document.querySelector("#addUser");
let records = document.getElementById('records')

let addUser = [];
let edit_id = null;
addUserBtn.addEventListener("click", () => {
    let name = inputTextField.value
    if (edit_id != null) {
        //edit
addUser.splice(edit_id,1,{
    "username":name
})
edit_id = null;
    } else {
    addUser.push({ "username": name })
    }
    saveData();
    displayData();
    inputTextField.value = ''
    addUserBtn.innerText = "Add User";
})
function saveData() {
    let strData = JSON.stringify(addUser)
    localStorage.setItem("username", strData)
}

let getData = localStorage.getItem("username")
if (addUser != null) {
    addUser = JSON.parse(getData)
}
function displayData() {
    let data = ' ';
    addUser.forEach((items, id) => {
        data += `<tr>
                  <td scope="col">${id + 1}</td>
                  <td scope="col" id="name">${items.username}</td>
                  <td scope="col">
          <button onclick = "editData(${id})" >Edit</button>
          <button onclick = "removeData(${id})">Delete</button>
                  </td>
                </tr>`;

    })
    records.innerHTML = data;
}
displayData();

function removeData(id) {
    addUser.splice(id, 1)
    saveData(addUser)
    displayData()
}

function editData(id) {
    edit_id = id;
    inputTextField.value = addUser[id].username;
    addUserBtn.innerText = 'Update User'
    // console.log(addUser[id].username)

}
