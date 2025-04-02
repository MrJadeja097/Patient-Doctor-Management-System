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


function view_receptionist(receptionist_id) {
  const receptionist = {
    firstname: "Akshay",
    lastname :'Nena',
    gender: "Male",
    Contact: "9016015315",
    Email: "akshaynena1243@gmail.com",
    Address: "Keshod",
    DOB: "14-06-2004",
    BloodGroup: "O+",
    receptionist_id: 101,

  };

  const profilecard = document.getElementById("profile-card");
  profilecard.innerHTML = "";
  profilecard.classList.add("profile-card");
  const receptionistcontent = document.createElement("div");
  receptionistcontent.classList.add("receptionistcontent");
  const profileimg = document.createElement("div");
  profileimg.classList.add("profile-img");
  const receptionistheading = document.createElement("div");
  const b = document.createElement("b");
  b.style.color = "#dc3545";
  b.style.cursor = "pointer";
  b.addEventListener("click", () => {
    closeModal("doc-modal");
  });

  profileimg.innerHTML = `
        <img src="/assets/d1.jpeg" alt="">
  `;
  receptionistheading.innerHTML = `
    <b style="color: #09333f; text-decoration: underline;">${receptionist.firstname}  ${receptionist.lastname} </b>
    <p style="text-align: justify;">Lorem ipsum dolor sit, amet consectetur adipisicing elit.
    Quaerat quasi vel laudantium soluta, cumque perferendis. Mollitia nam unde a atque officia
    expedita beatae aut quos in obcaecati, delectus tempore. Ipsam.</p>
  `;
  profileimg.appendChild(receptionistheading);
  b.innerHTML = `X`;
  receptionistcontent.appendChild(profileimg);
  receptionistcontent.appendChild(b);
  profilecard.appendChild(receptionistcontent);

  const master = document.createElement("div");
  master.classList.add('master')
  const basic = document.createElement("div");
  basic.classList.add("basic");
  const basiccontent = document.createElement("div");
  basiccontent.classList.add('basiccontent')

  basiccontent.innerHTML = `
  <span class="keys">Gender : </span><span class="values">${receptionist.gender}</span><br>
  <span class="keys">Email : </span><span class="values">${receptionist.Email}</span><br>
  <span class="keys">Contact : </span><span class="values">${receptionist.Contact}</span><br>
  <span class="keys">Address : </span><span class="values">${receptionist.Address}</span><br>
  <span class="keys">DOB : </span><span class="values">${receptionist.DOB}</span><br>
  <span class="keys">BloodGroup : </span><span class="values">${receptionist.BloodGroup}</span><br>
`;
  basic.appendChild(basiccontent);
  master.appendChild(basic);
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


const receptionist1 = {
  receptionist_id: 101,
  firstname: "Akshay",
  lastname: "Nena",
  profile_pic: "/assets/d1.jpeg",
  gender: "Male",
  email: "michelle@gmail.com",
  mobile: "95865866658",
};



async function create_receptionist_card(receptionist) {
  console.log('hi');
  
  const receptionist_container = document.getElementById("doc-container"); // container holding the cards of all the receptionists

  const receptionist_card = document.createElement("div"); // div to main card
  receptionist_card.setAttribute("class", "receptionist-card"); // adding the class to the card

  //---- Section of profile picture an name----
  const doc_profile = document.createElement("div"); // div of profile section of the card
  doc_profile.setAttribute("class", "doc-profile"); // adding class to the profile section
  const profile_img = document.createElement("img"); // element of profile picture
  profile_img.src = `${receptionist.profile_pic}`; // link of the profile picture from the database
  const name_h5 = document.createElement("h5"); // h5 for name of the receptionist
  name_h5.innerText = `${receptionist.firstname} ${receptionist.lastname}`; // display name of the receptionist

  // Appending the elements into the parent div
  doc_profile.appendChild(profile_img);
  doc_profile.appendChild(name_h5);
  //---- Section of profile picture and name ends----

  //---- Section of basic details starts ----
  const doc_info = document.createElement("div"); // div to hold all basic info of doc
  doc_info.setAttribute("class", "doc-info");

  const doc_dets = document.createElement("div"); // div to textual details
  doc_dets.setAttribute("class", "doc-dets");

  const extra_div = document.createElement("div"); // div to seperate the content
  extra_div.innerHTML = `
  <span class="key">Contact : </span><span class="value">${receptionist.mobile}</span><br>
  <span class="key">Email : </span><span class="value">${receptionist.email}</span><br>
        <span class="key">Gender : </span><span class="value">${receptionist.gender}</span><br>
    `;
  doc_dets.appendChild(extra_div);
  doc_info.appendChild(doc_dets);
  //---- Section of basic details ends----

  // ---- Section of buttons starts ----
  const doc_buttons = document.createElement("div"); // main div to hold all the buttons related to receptionist crud
    doc_buttons.setAttribute("class","doc-buttons")

  // creating the button to view the receptionist details
  const btn_view = document.createElement("button");
  btn_view.setAttribute("type", "button");
  btn_view.setAttribute("onClick", `view_receptionist(${receptionist.receptionist_id})`); // send the receptionist modal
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
  btn_edit.setAttribute("onClick", `update_receptionist(${receptionist.receptionist_id})`); // send the receptionist modal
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
  btn_delete.setAttribute("onClick", `delete_receptionist(${receptionist.receptionist_id})`); // send the receptionist modal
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

  receptionist_card.appendChild(doc_profile);
  receptionist_card.appendChild(doc_info);
  receptionist_container.appendChild(receptionist_card);
}

async function update_receptionist(receptionist_id) {
  const update_response = await fetch(`/admin/update_receptionist/${receptionist_id}`, {
    method: "GET",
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

create_receptionist_card(receptionist1)