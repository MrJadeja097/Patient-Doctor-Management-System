// functions to handle opening and closing of the modals
function closeModal(modalName) {
  document.getElementById(modalName).style.display = "none";
  document.getElementById("main").style.filter = "blur(0px)";
}

function showModal(modalName) {
  document.getElementById("main").style.filter = "blur(10px)";
  document.getElementById(modalName).style.display = "flex";
}

//   const response = await fetch(`/admin/view-doctor/${doctor_id}`, {
//     method: "GET",
//   });
//   const json = await response.json();
//   const doctor = json.doctors;

function view_doctor(doctor_id) {

  const doctor = {
    firstname: "Akshay",
    gender:'Male',
    Contact:'9016015315',
    Email:'akshaynena1243@gmail.com',
    Address:'Keshod',
    DOB:'14-06-2004',
    BloodGroup : 'O+',
    doctor_id:101,
    Department:'Cardiology',
    Education:'MBBS,MD',
    JoiningDate:'14-06-2020',
    practicingfrom:'23-03-2010',
    Experience:'10 years'
  };


  const profilecard = document.getElementById("profile-card");
  profilecard.innerHTML = ''
  profilecard.classList.add('profile-card')
  const doctorcontent = document.createElement("div");
  doctorcontent.classList.add('doctorcontent')
  const profileimg = document.createElement("div");
  profileimg.classList.add("profile-img");
  const doctorheading = document.createElement("div");
  const b = document.createElement("b");
  b.style.color = '#dc3545'
  b.style.cursor = 'pointer'
  b.addEventListener('click', () => {
    closeModal('doc-modal'); 
});

  profileimg.innerHTML = `
        <img src="/assets/d1.jpeg" alt="">
  `;
  doctorheading.innerHTML = `
    <b style="color: #09333f; text-decoration: underline;">${doctor.firstname}</b>
    <p style="text-align: justify;">Lorem ipsum dolor sit, amet consectetur adipisicing elit.
    Quaerat quasi vel laudantium soluta, cumque perferendis. Mollitia nam unde a atque officia
    expedita beatae aut quos in obcaecati, delectus tempore. Ipsam.</p>
  `;
  profileimg.appendChild(doctorheading);
  b.innerHTML = `X`;
  doctorcontent.appendChild(profileimg);
  doctorcontent.appendChild(b);
  profilecard.appendChild(doctorcontent);

  const master = document.createElement("div");
  master.style.display = 'flex'
  const basic = document.createElement("div");
  basic.classList.add("basic");
  const basiccontent = document.createElement("div");
  basiccontent.innerHTML = `
  <span class="key">Gender : </span><span class="value">${doctor.gender}</span><br>
  <span class="key">Education : </span><span class="value">${doctor.Contact}</span><br>
  <span class="key">Email : </span><span class="value">${doctor.Email}</span><br>
  <span class="key">Address : </span><span class="value">${doctor.Address}</span><br>
  <span class="key">DOB : </span><span class="value">${doctor.DOB}</span><br>
  <span class="key">BloodGroup : </span><span class="value">${doctor.BloodGroup}</span><br>
`;
  basic.appendChild(basiccontent);
  master.appendChild(basic);

  const profession = document.createElement("div");
  profession.classList.add("profession");
  const professioncontent = document.createElement("div");
  professioncontent.innerHTML = `
  <span class="key">Doctor Id : </span><span class="value">${doctor.doctor_id}</span><br>
  <span class="key">Department : </span><span class="value">${doctor.Department}</span><br>
  <span class="key">Education : </span><span class="value">${doctor.Education}</span><br>
  <span class="key">Joining Date : </span><span class="value">${doctor.JoiningDate}</span><br>
  <span class="key">Practicing From : </span><span class="value">${doctor.practicingfrom}</span><br>
  <span class="key">Experience : </span><span class="value">${doctor.Experience}</span><br>
`;
  profession.appendChild(professioncontent);
  master.appendChild(profession);
  profilecard.appendChild(master);

  const docbtns = document.createElement("div");
  docbtns.classList.add("doc-buttons");
  docbtns.style.width = '100%'
  docbtns.style.alignItems = 'center'
  docbtns.innerHTML = `
                <button class="btn-doc" style="color: #09333f;background-color: #ffc107;">Edit</button>
                <button class="btn-doc" style="color: white;background-color: #dc3545;"
                    onclick="showModal('delete-modal')">Delete</button>
  `;
  profilecard.appendChild(docbtns);
  showModal('doc-modal')
}

// function to create the list of doctors
async function create_doctor_card(
  doctor /* the input parameter is one object from the array of the object */
) {
  const doctor_container = document.getElementById("doc-container"); // container holding the cards of all the doctors

  const doctor_card = document.createElement("div"); // div to main card
  doctor_card.setAttribute("class", "doctor-card"); // adding the class to the card

  //---- Section of profile picture an name----
  const doc_profile = document.createElement("div"); // div of profile section of the card
  doc_profile.setAttribute("class", "doc-profile"); // adding class to the profile section
  const profile_img = document.createElement("img"); // element of profile picture
  profile_img.src = `${doctor.profile_pic}`; // link of the profile picture from the database
  const name_h5 = document.createElement("h5"); // h5 for name of the doctor
  name_h5.innerText = `Dr. ${doctor.firstname} ${doctor.lastname}`; // display name of the doctor

  // Appending the elements into the parent div
  doc_profile.appendChild(profile_img);
  doc_profile.appendChild(name_h5);
  //---- Section of profile picture and name ends----

  //---- Section of basic details starts ----
  const doc_info = document.createElement("div"); // div to hold all basic info of doc
  doc_info.setAttribute("class", "doc-info");

  const doc_dets = document.createElement("div"); // div to textual details
  doc_dets.setAttribute("class", "dov-dets");

  const extra_div = document.createElement("div"); // div to seperate the content
  extra_div.innerHTML = `
        <span class="key">Gender : </span><span class="value">${doctor.gender}</span><br>
        <span class="key">Education : </span><span class="value">${doctor.degree}</span><br>
        <span class="key">Gender : </span><span class="value">${doctor.gender}</span><br>
        <span class="key">Gender : </span><span class="value">${doctor.gender}</span><br>
        <span class="key">Gender : </span><span class="value">${doctor.gender}</span><br>

    `;
  //---- Section of basic details ends----
}

// create_doctor_card();

// Function to preview the profile image
document
  .getElementById("profile_picture")
  .addEventListener("change", function (e) {
    if (this.files && this.files[0]) {
      var img = document.getElementById("preview");
      img.src = URL.createObjectURL(this.files[0]);
      img.style.display = "block";
    }
  });
