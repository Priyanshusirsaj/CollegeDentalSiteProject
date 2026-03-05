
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
      navbar.style.background = "#4169E1";
    } else {
      body.style.background = "black";
      navbar.style.background = "white";
    }
  };


  // search bar code

const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");

searchBtn.addEventListener("click", performSearch);
searchInput.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        performSearch();
    }
});

function performSearch(){
    const value = searchInput.value.toLowerCase().trim();

    if(value === ""){
        Swal.fire({
            icon: "warning",
            title: "Please Enter Something"
        });
        return;
    }

    let found = false;

    // List of searchable sections
    const sections = [
        { keyword: "doctor", id: "doc" },
        { keyword: "faq", id: "qs_section" },
        { keyword: "appointment", id: "doc" },
        { keyword: "invisalign", id: "invisalign" },
        { keyword: "implant", id: "implantologist" }
    ];

    sections.forEach(item => {
        if(value.includes(item.keyword)){
            const element = document.getElementById(item.id);
            if(element){
                element.scrollIntoView({ behavior: "smooth" });
                highlight(element);
                found = true;
            }
        }
    });

    if(!found){
        Swal.fire({
            icon: "error",
            title: "No Results Found"
        });
    }
}

function highlight(element){
    element.style.boxShadow = "0 0 20px #6cihini"; // slight typo fix below
    element.style.boxShadow = "0 0 20px #6cihini";
    element.style.boxShadow = "0 0 20px #6c73ff";
    setTimeout(()=>{
        element.style.boxShadow = "none";
    },2000);
}


  // sweet alert for Contact details
  const contact = document.querySelector("#contact");

  contact.onclick = () => {
    Swal.fire({
      title: '<strong>📞 Contact Me</strong>',
      html: `
        <div style="text-align:left; font-size:16px;">
          <p><b>Name:</b> Priyaanshu Sirsaaj</p>
          <p><b>Email:</b> priyanshu@gmail.com</p>
          <p><b>Phone:</b> +91 9876543210</p>
          <p><b>Location:</b>Gondia Maharashtra, India</p>
        </div>
      `,
      icon: 'info',
      showCloseButton: true,
      confirmButtonText: 'Send Email ✉️',
      confirmButtonColor: '#2563eb',
      background: '#f9fafb',
      backdrop: `
        rgba(0,0,0,0.6)
        url("https://www.transparenttextures.com/patterns/cubes.png")
        left top
        no-repeat
      `,
    }).then((result) => {
      if (result.isConfirmed) {
        window.location.href = "mailto:priyanshu@gmail.com";
      }
    });
  };


  
  // make a sweet alert for logout
  const logout = document.querySelector("#logout");

logout.onclick = () => {
  Swal.fire({
    title: "🔐 Secure Logout",
    html: `
      <input type="email" id="swal-email" class="swal2-input" placeholder="Enter your email">
      <input type="password" id="swal-password" class="swal2-input" placeholder="Enter your password">
    `,
    confirmButtonText: "Logout",
    showCancelButton: true,
    cancelButtonText: "Cancel",
    confirmButtonColor: "#dc2626",
    cancelButtonColor: "#6b7280",
    background: "#f9fafb",
    backdrop: "rgba(0,0,0,0.6)",
    focusConfirm: false,

    preConfirm: () => {
      const email = document.getElementById("swal-email").value;
      const password = document.getElementById("swal-password").value;

      if (!email || !password) {
        Swal.showValidationMessage("⚠️ Please enter both email and password");
        return false;
      }

      return { email: email, password: password };
    }
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire({
        icon: "success",
        title: "Logged Out!",
        text: "You have been successfully logged out.",
        confirmButtonColor: "#2563eb"
      });

    }
  });
};



// check status js code

};

const statusIcon = document.getElementById("statusIcon");
const statusText = document.getElementById("statusText");
const statusMessage = document.getElementById("statusMessage");
const refreshBtn = document.getElementById("refreshBtn");

function loadStatus(){

    let status = localStorage.getItem("appointmentStatus");

    // If no status saved, default to process
    if(!status){
        status = "process";
        localStorage.setItem("appointmentStatus","process");
    }

    if(status === "success"){
        statusIcon.innerHTML = "🟢";
        statusText.innerText = "Appointment Confirmed";
        statusText.className = "success";
        statusMessage.innerText = "Your appointment has been successfully approved by clinic.";
    }

    else if(status === "reject"){
        statusIcon.innerHTML = "🔴";
        statusText.innerText = "Appointment Rejected";
        statusText.className = "reject";
        statusMessage.innerText = "Sorry! Your appointment was rejected. Please book again.";
    }

    else{
        statusIcon.innerHTML = "🟡";
        statusText.innerText = "Appointment In Process";
        statusText.className = "process";
        statusMessage.innerText = "Your appointment request is under review.";
    }
}

// Refresh button randomly changes status (Demo purpose)
refreshBtn.onclick=()=> {

    const randomStatus = ["success","reject","process"];
    const newStatus = randomStatus[Math.floor(Math.random()*3)];

    localStorage.setItem("appointmentStatus", newStatus);

    Swal.fire({
        icon: "info",
        title: "Status Updated!"
    });

    loadStatus();
};

loadStatus();