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
  document.getElementById(modalName).style.display = "none";
  document.getElementById("main").style.filter = "blur(0px)";
}
function showModal(modalName) {
  document.getElementById("main").style.filter = "blur(10px)";
  document.getElementById(modalName).style.display = "flex";
}


const doctor = {
    doctor_id : 101,
    firstname : "Michelle",
    lastname : "Laurence",
    profile_pic:'/assets/d1.jpeg',
    gender : "Female",
    degree : "MBBS,MD,PHD",
    department : "Cardiology",
    email : "michelle@gmail.com",
    mobile : "95865866658"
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
        <span class="key">Department : </span><span class="value">${doctor.department}</span><br>
        <span class="key">Email : </span><span class="value">${doctor.email}</span><br>
        <span class="key">Contact : </span><span class="value">${doctor.mobile}</span><br>

    `;
  doc_dets.appendChild(extra_div);
  doc_info.appendChild(doc_dets);
  //---- Section of basic details ends----

  // ---- Section of buttons starts ----
  const doc_buttons = document.createElement("div"); // main div to hold all the buttons related to doctor crud
    doc_buttons.setAttribute("class","doc-buttons")

  // creating the button to view the doctor details
  const btn_view = document.createElement("button");
  btn_view.setAttribute("type", "button");
  btn_view.setAttribute("onClick", `view_doctor(${doctor.doctor_id})`); // send the doctor modal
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
  btn_delete.setAttribute("onClick", `delete_doctor(${doctor.doctor_id})`); // send the doctor modal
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


async function update_doctor(doctor_id)
{
    const update_response = await fetch(`/admin/update_doctor/${doctor_id}`,{
        method:"GET"
    });

    const response_obj = await update_response.json(); 

    if(response_obj.statuscode == 200)
    {
        // data fetched successfully
        show_update_form(response_obj.data); // sending the data to the udpate form
    }
    else if(response_obj.status==401)
    {
        // Error occured
        showModal('error-400');
    }
    else
    {
        showModal('error-500');
    }
}
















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