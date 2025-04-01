// functions to handle opening and closing of the modals
function closeModal(modalName) {
    document.getElementById(modalName).style.display = 'none';
    document.getElementById("main").style.filter = "blur(0px)"
}
function showModal(modalName) {
    document.getElementById("main").style.filter = "blur(10px)"
    document.getElementById(modalName).style.display = 'flex';

}


// function to create the list of doctors
async function create_doctor_card(doctor /* the input parameter is one object from the array of the object */)
{
    const doctor_container = document.getElementById('doc-container'); // container holding the cards of all the doctors
    
    const doctor_card = document.createElement("div"); // div to main card
    doctor_card.setAttribute("class","doctor-card"); // adding the class to the card



    //---- Section of profile picture an name----
    const doc_profile = document.createElement('div'); // div of profile section of the card
    doc_profile.setAttribute("class","doc-profile"); // adding class to the profile section
    const profile_img=document.createElement("img"); // element of profile picture
    profile_img.src = `${doctor.profile_pic}`; // link of the profile picture from the database
    const name_h5 = document.createElement('h5'); // h5 for name of the doctor
    name_h5.innerText = `Dr. ${doctor.firstname} ${doctor.lastname}`; // display name of the doctor

    // Appending the elements into the parent div
    doc_profile.appendChild(profile_img);
    doc_profile.appendChild(name_h5);
    //---- Section of profile picture and name ends----


    //---- Section of basic details starts ----
    const doc_info = document.createElement("div"); // div to hold all basic info of doc
    doc_info.setAttribute("class","doc-info");

    const doc_dets = document.createElement("div"); // div to textual details 
    doc_dets.setAttribute("class","dov-dets");

    const extra_div = document.createElement("div"); // div to seperate the content
    extra_div.innerHTML = `
        <span class="key">Gender : </span><span class="value">${doctor.gender}</span><br>
        <span class="key">Education : </span><span class="value">${doctor.degree}</span><br>
        <span class="key">Gender : </span><span class="value">${doctor.gender}</span><br>
        <span class="key">Gender : </span><span class="value">${doctor.gender}</span><br>
        <span class="key">Gender : </span><span class="value">${doctor.gender}</span><br>

    `
    //---- Section of basic details ends----

}

create_doctor_card()

// Function to preview the profile image
document.getElementById("profile_picture").addEventListener("change", function (e) {
    if (this.files && this.files[0]) {
        var img = document.getElementById("preview");
        img.src = URL.createObjectURL(this.files[0]);
        img.style.display = "block";
    }
});
