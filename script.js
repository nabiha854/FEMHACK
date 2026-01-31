// ---------- PAGE CONTROL ----------
function hideAll(){
  signupPage.classList.add("hidden");
  loginPage.classList.add("hidden");
  dashboard.classList.add("hidden");
  resumeForm.classList.add("hidden");
  resumeList.classList.add("hidden");
}
function showLogin(){ hideAll(); loginPage.classList.remove("hidden"); }
function showSignup(){ hideAll(); signupPage.classList.remove("hidden"); }
function showDashboard(){ hideAll(); dashboard.classList.remove("hidden"); }
function showResumeForm(){
  hideAll();
  dashboard.classList.remove("hidden");
  resumeForm.classList.remove("hidden");
}
function showResumes(){
  hideAll();
  dashboard.classList.remove("hidden");
  resumeList.classList.remove("hidden");
  loadResumes();
}

// ---------- SIGNUP ----------
function signup(){
  let users = JSON.parse(localStorage.getItem("users")) || [];
  let name=sName.value, email=sEmail.value, pass=sPass.value, cpass=sCPass.value;

  if(!name || !email || !pass || !cpass){
    alert("All fields required");
    return;
  }
  if(pass !== cpass){
    alert("Passwords do not match");
    return;
  }
  if(users.find(u => u.email === email)){
    alert("Email already exists");
    return;
  }

  users.push({name,email,pass});
  localStorage.setItem("users",JSON.stringify(users));
  alert("Signup successful");
  showLogin();
}

// ---------- LOGIN ----------
function login(){
  let users = JSON.parse(localStorage.getItem("users")) || [];
  let user = users.find(u => u.email===lEmail.value && u.pass===lPass.value);
  if(!user){
    alert("Invalid login");
    return;
  }
  localStorage.setItem("loggedUser",user.email);
  showDashboard();
}

// ---------- LOGOUT ----------
function logout(){
  localStorage.removeItem("loggedUser");
  showLogin();
}

// ---------- SAVE RESUME ----------
function saveResume(){
  let resumes = JSON.parse(localStorage.getItem("resumes")) || [];
  resumes.push({
    id: Date.now(),
    user: localStorage.getItem("loggedUser"),
    title: title.value,
    summary: summary.value,
    education: education.value,
    experience: experience.value,
    skills: skills.value,
    languages: languages.value
  });
  localStorage.setItem("resumes",JSON.stringify(resumes));
  alert("Resume saved");
  showResumes();
}

// ---------- LOAD RESUMES ----------
function loadResumes(){
  let user = localStorage.getItem("loggedUser");
  let resumes = JSON.parse(localStorage.getItem("resumes")) || [];
  resumeList.innerHTML="";
  resumes.filter(r=>r.user===user).forEach(r=>{
    resumeList.innerHTML += `
      <div class="card p-3 mb-2">
        <h5>${r.title}</h5>
        <p>${r.summary}</p>
        <button class="btn btn-danger btn-sm" onclick="deleteResume(${r.id})">Delete</button>
      </div>
    `;
  });
}

// ---------- DELETE ----------
function deleteResume(id){
  let resumes = JSON.parse(localStorage.getItem("resumes"));
  resumes = resumes.filter(r=>r.id!==id);
  localStorage.setItem("resumes",JSON.stringify(resumes));
  loadResumes();
}

// ---------- DEFAULT ----------
showSignup();
