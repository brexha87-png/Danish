
document.addEventListener('DOMContentLoaded', function() {
  
  const regForm = document.getElementById('regForm');
  if (regForm) {
    regForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      if (!regForm.checkValidity()) {
        regForm.classList.add('was-validated');
      
        const firstInvalid = regForm.querySelector(':invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      
      const formData = new FormData(regForm);
     
      
      const successModalEl = document.getElementById('successModal');
      if (successModalEl) {
        const modal = new bootstrap.Modal(successModalEl);
        modal.show();
      
        regForm.reset();
        regForm.classList.remove('was-validated');
      } else {
        alert('Registration successful!');
        regForm.reset();
        regForm.classList.remove('was-validated');
      }
    }, false);
  }

  
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.classList.add('was-validated');
        const firstInvalid = contactForm.querySelector(':invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }
   
      alert('Thanks — your message has been sent');
      contactForm.reset();
      contactForm.classList.remove('was-validated');
    });
  }
});
