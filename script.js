function toggleDescription(section) {
  const descIds = ['fullstack','frontend','backend','database'];

  // Hide all descriptions first
  descIds.forEach(id => {
    const div = document.getElementById('desc-' + id);
    if(id !== section) div.style.display = 'none';
  });

  const descriptionDiv = document.getElementById('desc-' + section);

  if(descriptionDiv.style.display === 'block') {
    // If already visible, hide it
    descriptionDiv.style.display = 'none';
  } else {
    // Show the selected description
    let content = '';
    if(section === 'fullstack') {
      content = 
        '<div class="alert alert-dark">' +
        'Full Stack Development means working on both the Front-End and Back-End of a web application.<br>' +
        'It involves designing, coding, and connecting all layers so the app works smoothly.<br>' +
        'Key Features:<br>' +
        '- Handles both user interface and server-side logic<br>' +
        '- Connects the front-end to databases<br>' +
        '- Ensures data flows correctly and efficiently<br>' +
        '- Makes websites interactive and dynamic<br>' +
        '- Provides complete end-to-end web solutions' +
        '</div>';
    } else if(section === 'frontend') {
      content = 
        '<div class="alert alert-primary">' +
        'Front-End is the part of a website or app that you see and interact with.<br>' +
        'It includes buttons, text, images, and layouts.<br>' +
        'Developers use HTML for structure, CSS for styling, and JavaScript for interactivity.<br>' +
        'It ensures the user experience is smooth and enjoyable.<br>' +
        'Every click, scroll, or animation happens because of the Front-End.<br>' +
        'Without it, users would see only plain, static pages.' +
        '</div>';
    } else if(section === 'backend') {
      content = 
        '<div class="alert alert-success">' +
        'Back-End is like the engine behind a website.<br>' +
        'It processes requests from the user and decides what data to send.<br>' +
        'Uses languages like Python, Java, or Node.js to implement logic.<br>' +
        'Ensures the Front-End and Database communicate correctly.<br>' +
        'Handles data validation, authentication, and server operations.<br>' +
        'Users don’t see it, but it keeps the app functional and reliable.' +
        '</div>';
    } else if(section === 'database') {
      content = 
        '<div class="alert alert-warning text-dark">' +
        'A Database stores all the information of a web application.<br>' +
        'It keeps records like users, messages, products, and scores.<br>' +
        'Back-End interacts with it to save or retrieve data.<br>' +
        'Without a database, apps couldn’t remember user info.<br>' +
        'It makes websites dynamic instead of static.<br>' +
        'Everything you save online is organized and stored here.' +
        '</div>';
    }

    descriptionDiv.innerHTML = content;
    descriptionDiv.style.display = 'block';
  }
}
