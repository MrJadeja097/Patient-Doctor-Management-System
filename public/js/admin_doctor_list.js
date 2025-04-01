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

// functions to handle opening and closing of the modals
function closeModal(modalName) {
  if (modalName === "add-doc-modal") {
    document.getElementById("add-recep-form").reset();
  }

  document.getElementById(modalName).style.display = "none";
  document.getElementById("main").style.filter = "blur(0px)";
}

function showModal(modalName, id = null) {
    if(modalName === 'delete-modal')
    {
        // the modal called is modal for deleting the doctor
        document.getElementById('btn-delete').setAttribute('onclick',`delete_doctor(${id})`)
    }
    console.log(modalName)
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

async function delete_doctor(doctor_id)
{
    const delete_response = await fetch(`/admin/delete-doctor/${doctor_id}`,{
        method:"GET"
    });

}
const doctor = [
  {
    doctor_id: 101,
    firstname: "Michelle",
    lastname: "Laurence",
    profile_pic: "/assets/d1.jpeg",
    gender: "Female",
    degree: "MBBS,MD,PHD",
    department: "Cardiology",
    email: "michelle@gmail.com",
    mobile: "95865866658",
  },
  {
    doctor_id: 102,
    firstname: "Michelle",
    lastname: "Laurence",
    profile_pic: "/assets/d1.jpeg",
    gender: "Female",
    degree: "MBBS,MD,PHD",
    department: "Cardiology",
    email: "michelle@gmail.com",
    mobile: "95865866658",
  },
];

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
        <span class="key">Department : </span><span class="value">${doctor.department}</span><br>
        <span class="key">Email : </span><span class="value">${doctor.email}</span><br>
        <span class="key">Contact : </span><span class="value">${doctor.mobile}</span><br>

    `;
  doc_dets.appendChild(extra_div);
  doc_info.appendChild(doc_dets);
  //---- Section of basic details ends----

    ;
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
  // ---- Section of buttons starts ----
  const doc_buttons = document.createElement("div"); // main div to hold all the buttons related to doctor crud
  doc_buttons.setAttribute("class", "doc-buttons");

  // creating the button to view the doctor details
  const btn_view = document.createElement("button");
  btn_view.setAttribute("type", "button");
  btn_view.setAttribute("onClick", `view_doctor(${doctor.id})`); // send the doctor modal
  btn_view.setAttribute("class", "btn-doc");
  btn_view.setAttribute("style", "color:white;background-color:#058ca9");
  btn_view.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-eye-fill" viewBox="0 0 16 16">
    <path d="M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0"/>
    <path d="M0 8s3-5.5 8-5.5S16 8 16 8s-3 5.5-8 5.5S0 8 0 8m8 3.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7"/></svg>
    `;
  doc_buttons.appendChild(btn_view);

  // Edit Button
  const btn_edit = document.createElement("button");
  btn_edit.setAttribute("type", "button");
  btn_edit.setAttribute("onClick", `update_doctor(${doctor.doctor_id})`); // send the doctor modal
  btn_edit.setAttribute("class", "btn-doc");
  btn_edit.setAttribute("style", "color:#09333f;background-color:#ffc107");
  btn_edit.innerHTML = `
   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pencil-square" viewBox="0 0 16 16">
    <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z"/>
    <path fill-rule="evenodd" d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z"/>
    </svg>
`;
  doc_buttons.appendChild(btn_edit);

  // Delete Button
  const btn_delete = document.createElement("button");
  btn_delete.setAttribute("type", "button");
  btn_delete.setAttribute(
    "onClick",
    `showModal('delete-modal',${doctor.doctor_id})`
  ); // send the doctor modal
  btn_delete.setAttribute("class", "btn-doc");
  btn_delete.setAttribute("style", "color:white;background-color:#dc3545");
  btn_delete.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash-fill" viewBox="0 0 16 16">
    <path d="M2.5 1a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1H3v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4h.5a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zm3 4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5M8 5a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7A.5.5 0 0 1 8 5m3 .5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 1 0"/>
    </svg>
`;
  doc_buttons.appendChild(btn_delete);

  doc_info.appendChild(doc_buttons); // append the buttons to the main div
  // ---- Section of buttons ends ----

  doctor_card.appendChild(doc_profile);
  doctor_card.appendChild(doc_info);
  doctor_container.appendChild(doctor_card);
}



async function update_doctor(doctor_id) {
  const update_response = await fetch(`/admin/update_doctor/${doctor_id}`, {
    method: "GET"
  });

  const response_obj = await update_response.json();

  if (response_obj.statuscode == 200) {
    // data fetched successfully
    show_update_form(response_obj.data); // sending the data to the udpate form
  } else if (response_obj.status == 401) {
    // Error occured
    showModal("error-400");
  } else {
    showModal("error-500");
  }
}

async function save_update()
{
    const form_data=new FormData(document.getElementById('doctor-udpate-form'));

    const update_response = await fetch('/admin/updat-doctor',{
        method:"GET",
        body:form_data
    });
}

document.getElementById("doc-name").addEventListener("keydown", async () => {
  var name = document.getElementById("doc-name").value; // get the
  const formData = new FormData();
  formData.append("doctor_name", `${name}`); // appending the doctor name to the formdata
  const doctor_list = await fetch("/admin/search-doctor", {
    method: "GET",
    body: formData,
  });

  const response_obj = await doctor_list.json();
  if (response_obj.statuscode == 200) {
    // data fetched successfully
    if (response_obj.data.length > 0) {
      // there is data present in the object then...
      response_obj.data.forEach((element) => {
        create_doctor_card(element); // dynamically creating the doctor card
      });
    } else {
      const null_div = document.createElement("div");
      null_div.setAttribute(
        "style",
        "width:100;display:flex;justify-content:center;align-items:center; font-size:20px; font-weight:600;"
      );
      document.getElementById("doc-container").style.display = "block";
      null_div.innerText = "NO RECORDS FOUND.";
    }
  } else if (response_obj.status == 401) {
    // Error occured
    alert("Something Went Wrong.");
  } else {
    alert("Internal Server Error.");
  }
});

async function view_doctor(doctor_id) {

    const response = await fetch(`http://192.168.22.106:3000/admin/doctor-details/${doctor_id}`,{
        method:"GET"
    });

    const doctor_data = await response.json();
    const doctor = doctor_data.data.data;
    // console.log("Doctor : ",doctor.);
    if(response.status == 200)
    {
        console.log(doctor);
        const profilecard = document.getElementById("profile-card");
        profilecard.innerHTML = "";
        profilecard.classList.add("profile-card");
        const doctorcontent = document.createElement("div");
        doctorcontent.classList.add("doctorcontent");
        const profileimg = document.createElement("div");
        profileimg.classList.add("profile-img");
        const doctorheading = document.createElement("div");
        const b = document.createElement("b");
        b.style.color = "#dc3545";
        b.style.cursor = "pointer";
        b.addEventListener("click", () => {
          closeModal("doc-modal");
        });
      
        profileimg.innerHTML = `
                <img src="/assets/d1.jpeg" alt="">
          `;
        doctorheading.innerHTML = `
            <b style="color: #09333f; text-decoration: underline;">Dr. ${doctor.basic_details[0].firstname} ${doctor.basic_details[0].lastname}</b>
            <p style="text-align: justify;">${doctor.doctor_details[0].description}</p>
          `;
        profileimg.appendChild(doctorheading);
        b.innerHTML = `X`;
        doctorcontent.appendChild(profileimg);
        doctorcontent.appendChild(b);
        profilecard.appendChild(doctorcontent);
      
        const master = document.createElement("div");
        master.style.display = "flex";
        const basic = document.createElement("div");
        basic.classList.add("basic");
        basic.setAttribute(
          "style",
          "border-right: 1px solid lightgray; padding: 0 10px;"
        );
        const basiccontent = document.createElement("div");
        basiccontent.innerHTML = `
          <span class="key">Gender : </span><span class="value">${doctor.basic_details[0].gender}</span><br>
          <span class="key">Education : </span><span class="value">${doctor.Contact}</span><br>
          <span class="key">Email : </span><span class="value">${doctor.basic_details[0].email}</span><br>
          <span class="key">Address : </span><span class="value">${doctor.basic_details[0].address}</span><br>
          <span class="key">DOB : </span><span class="value">${doctor.basic_details[0].dob.split('T')[0]}</span><br>
          <span class="key">BloodGroup : </span><span class="value">${doctor.basic_details[0].blood_group}</span><br>
        `;
        basic.appendChild(basiccontent);
        master.appendChild(basic);
      
        const profession = document.createElement("div");
        profession.classList.add("profession");
        const professioncontent = document.createElement("div");
        professioncontent.innerHTML = `
          <span class="key">Doctor Id : </span><span class="value">${doctor.doctor_details[0].doctor_id}</span><br>
          <span class="key">Department : </span><span class="value">${doctor.doctor_details[0].department}</span><br>
          <span class="key">Education : </span><span class="value">${doctor.doctor_details[0].degree}</span><br>
          <span class="key">Joining Date : </span><span class="value">${doctor.doctor_details[0].joining_date.split('T')[0]}</span><br>
          <span class="key">Practicing From : </span><span class="value">${doctor.doctor_details[0].practicing_from.split('T')[0]}</span><br>
          <span class="key">Experience : </span><span class="value">${experience_calculator(doctor.doctor_details[0].practicing_from)}</span><br>
        `;
        profession.appendChild(professioncontent);
        master.appendChild(profession);
        profilecard.appendChild(master);
      
        const docbtns = document.createElement("div");
        docbtns.classList.add("doc-buttons");
        docbtns.style.width = "100%";
        docbtns.style.alignItems = "center";
        docbtns.innerHTML = `
      <button class="btn-doc" style="color: #09333f;background-color: #ffc107;">Edit</button>
      <button class="btn-doc" style="color: white;background-color: #dc3545;"
      onclick="showModal('delete-modal')">Delete</button>
          `;
        profilecard.appendChild(docbtns);
        showModal("doc-modal");

    }
}


function experience_calculator(from)
{
    const from_date = new Date(from);
    const today = new Date();
    const diff_time = parseInt((today - from_date)/1000);
    // const today_date = [today.getDate(),today.getMonth()+1,today.getFullYear()].join('-')
    // console.log(today_date); 

    // const today_object=new Date(today_date);
    // const join = new Date(from.split('T')[0]);
    // console.log(join,today_object)
    // const monthDiff = (startDate, endDate) => Math.max(0, (endDate.getFullYear() - startDate.getFullYear()) * 12 - startDate.getMonth() + endDate.getMonth());
    // monthDiff(join,today_date)
}

// function reset_add_receptionist()
// {
//     document.getElementById('add-recep-form').reset();
// }

document.addEventListener("DOMContentLoaded", async () => {
  const doctor_list = await fetch("http://192.168.22.106:3000/admin/list-doctors", {
    method: "GET",
  });

  let response_obj = doctor_list;
  if (response_obj.status == 200) {
     response_obj = await response_obj.json();
     console.log(response_obj.data.data)
    
    // Data fetched successfully
    if (response_obj.data.data.length > 0) {
      document.getElementById("doc-container").style.display = "grid";
      // There is data present in the object
      response_obj.data.data.forEach((element) => {
        create_doctor_card(element);
      });
    } else {
      // There is no data present in the doctor record
      const null_div = document.createElement("div");
      null_div.setAttribute(
        "style",
        "width:100;display:flex;justify-content:center;align-items:center; font-size:20px; font-weight:600;"
      );
      document.getElementById("doc-container").style.display = "block";
      null_div.innerText = "NO RECORDS FOUND.";
    }
  } else if (response_obj.status == 401) {
    // Error occured
    alert("eRROR")


  } else {
    console.log(response_obj)
    alert("Internal Server Error")
  }
});

// Testing the functins
create_doctor_card(doctor);
create_doctor_card(doctor);
create_doctor_card(doctor);
create_doctor_card(doctor);
create_doctor_card(doctor);
create_doctor_card(doctor);
create_doctor_card(doctor);
create_doctor_card(doctor);
create_doctor_card(doctor);
create_doctor_card(doctor);
create_doctor_card(doctor);
create_doctor_card(doctor);
create_doctor_card(doctor);
create_doctor_card(doctor);
create_doctor_card(doctor);
create_doctor_card(doctor);
create_doctor_card(doctor);
create_doctor_card(doctor);


function addDuration(event) {
  event.preventDefault();
  // let newNode = event.target.nextAdjacentElement();
  let newNode = document.querySelectorAll('.time_slot')[0].cloneNode(true);
  console.log(newNode);

  let removeButton = document.createElement('button');
  removeButton.innerText = 'Remove';
  removeButton.className = 'removeButton';
  removeButton.addEventListener('click', removeDuration);
  removeButton.setAttribute("style","padding:5px 10px;color:white;background-color:#dc3545;border:none;border-radius:5px; font-weight:600")
  newNode.appendChild(removeButton);
  const hr=document.createElement("hr");
  newNode.appendChild(hr);
  document.getElementById('time_slot_container').appendChild(newNode);
}
function removeDuration(event) {
  event.target.parentNode.remove();
}

