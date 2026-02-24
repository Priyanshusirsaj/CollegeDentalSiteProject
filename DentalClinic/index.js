// window.onload = () => {
//     const menu = document.getElementById("menu_icon");
//     const menuDiv = document.querySelector(".menu");
//     const nightMode = document.querySelector(".night_mode")
//    const body = document.querySelector("#body")
//    const navbar = document.querySelector("#nav_s");


  
//     menu.onclick = () => {
//       if (menuDiv.style.display === "flex") {
//         menuDiv.style.display = "none";
//       } else {
//         menuDiv.style.display = "flex";
//       }
//     };



//     nightMode.onclick = () => {
//       if (body.style.background === "black") {
//         body.style.background = "#E3E0DB";
//        navbar.style.background = "red"
//       } else {
//         body.style.background = "black";
//         navbar.style.background = "white"
//         nav.style.color = "white";
//       }
//     };




//     document.addEventListener("DOMContentLoaded", function () {

//       const form = document.querySelector("form");
//       const inputs = document.querySelectorAll(".loginInput");
//       const registerBtn = document.querySelector(".login_btn");
  
//       registerBtn.addEventListener("click", function (e) {
//           e.preventDefault(); // stop default redirect
  
//           let firstName = inputs[0].value.trim();
//           let lastName = inputs[1].value.trim();
//           let email = inputs[2].value.trim();
//           let phone = inputs[3].value.trim();
//           let dob = inputs[4].value.trim();
//           let address = inputs[5].value.trim();
//           let nationality = inputs[6].value.trim();
//           let pin = inputs[7].value.trim();
  
//           // Email regex
//           const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
//           // Phone regex (10 digit)
//           const phonePattern = /^[0-9]{10}$/;
  
//           // PIN regex (6 digit)
//           const pinPattern = /^[0-9]{6}$/;
  
//           if (firstName === "") {
//               alert("First Name is required");
//               return;
//           }
  
//           if (!emailPattern.test(email)) {
//               alert("Enter valid Email");
//               return;
//           }
  
//           if (!phonePattern.test(phone)) {
//               alert("Enter valid 10 digit Mobile Number");
//               return;
//           }
  
//           if (dob === "") {
//               alert("Date of Birth is required");
//               return;
//           }
  
//           if (!pinPattern.test(pin)) {
//               alert("Enter valid 6 digit PIN Code");
//               return;
//           }
  
//           // If all validations pass
//           alert("Registration Successful ✅");
//           window.location.href = "/dental/dental.html";
//       });
  
//   });


 


    
//   };

window.onload = () => {

  const menu = document.getElementById("menu_icon");
  const menuDiv = document.querySelector(".menu");
  const nightMode = document.querySelector(".night_mode");
  const body = document.querySelector("#body");
  const navbar = document.querySelector("#nav_s");

  // Menu toggle
  menu.onclick = () => {
    menuDiv.style.display =
      menuDiv.style.display === "flex" ? "none" : "flex";
  };

  // Night mode
  nightMode.onclick = () => {
    if (body.style.background === "black") {
      body.style.background = "#E3E0DB";
      navbar.style.background = "red";
    } else {
      body.style.background = "black";
      navbar.style.background = "white";
    }
  };

  // =========================
  // FORM VALIDATION START
  // =========================

  const form = document.querySelector(".formR");
  const inputs = document.querySelectorAll(".loginInput");
  const para = document.querySelectorAll(".para")

  form.onclick= function (e) {
    e.preventDefault(); // stop form submit

    let firstName = inputs[0].value.trim();
    let email = inputs[2].value.trim();
    let phone = inputs[3].value.trim();
    let dob = inputs[4].value.trim();
    let pin = inputs[7].value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9]{10}$/;
    const pinPattern = /^[0-9]{6}$/;

    if (firstName === "") {
      para.innerHTML="name is required"
      return;
    }

    if (!emailPattern.test(email)) {
      para.innerHTML="name is required"
      return;
    }

    if (!phonePattern.test(phone)) {
       para.innerHTML="name is required"
      return;
    }

    if (dob === "") {
       para.innerHTML="name is required"
      return;
    }

    if (!pinPattern.test(pin)) {
      para.innerHTML="name is required"
      return;
    }

    alert("Registration Successful ✅");
    window.location.href = "/dental/dental.html";
  };

};