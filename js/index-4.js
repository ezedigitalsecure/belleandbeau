const emailForm = document.getElementById('emailListForm');
  const emailStatus = document.getElementById('emailListStatus');
  if(emailForm) sendToInbox(emailForm, emailStatus, 'New Website: Email List Signup');
  const reviewForm = document.getElementById('reviewForm');
  const reviewStatus = document.getElementById('reviewStatus');
  if(reviewForm) sendToInbox(reviewForm, reviewStatus, 'New Website: Client Review Submission');
  const chesterForm = document.getElementById('chesterForm');
  if(chesterForm) sendToInbox(chesterForm, document.getElementById('chesterStatus'), 'New Website: Chester Waiting List');
