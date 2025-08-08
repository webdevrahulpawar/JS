// let usernameTextField = document.getElementById("username");

// // let add = document.getElementById('addUser')

// const userData = [];
// function submit() {
//   let name = usernameTextField.value;
//   //   alert(name1);
//   userData.push({ username: name });
//   // console.log(userData)
//   saveData(userData);
// }
// function saveData() {
//   //   console.log(userData);
//   let userDataWithString = JSON.stringify(userData);
//   //   console.log(userDataWithString);
//   localStorage.setItem("username", userDataWithString);
//   let name = localStorage.getItem("username");
//   console.log(name);
// }

let userInputTextField = document.getElementById("username");
// console.log(userInputTextField);
let records = document.getElementById("records");
let userData = [];

addUser.onclick = () => {
  // console.log("Clicked");
  let name = userInputTextField.value;

  // function deletedata(){
//   localStorage.removeItem()
// }

  userData.push({
    "username": name,
  });
  saveData(userData);
};

function saveData(userData) {
  let data = JSON.stringify(userData);
  localStorage.setItem("username", data);
}

let data = localStorage.getItem("username");
// console.log(data);
if (data != null) {
  userData = JSON.parse(data);
}

console.log(userData);

function displaydata() {
  let data = "";
  userData.forEach((item, index) => {
    // console.log(item);
    data += ` <tr>
                  <td scope="col">${index + 1}</td>
                  <td scope="col" id="name">${item.username}</td>
                <td>
                  <link scope="col" onclick='editdata()'>edit</link>
                  
                  <link scope="col" onclick='deletedata()'>delete</link>
                </td>  
             </tr>
             <br/>
    `;
  });
  console.log(data)
  records.innerHTML = data;
}
displaydata();

