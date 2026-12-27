let clubs = [];

async function loadClubs() {
  try {
    const response = await fetch('./clubs.json');
    if (!response.ok) throw new Error('Failed to load clubs.json');
    const jsonText = await response.text();
    const jsonWithoutHeaderComment = jsonText.replace(/^\s*\/\*[\s\S]*?\*\//, '');
    clubs = JSON.parse(jsonWithoutHeaderComment);
  } catch (error) {
    console.error(error);
    document.getElementById('results').innerHTML =
      '<p>Could not load clubs. Make sure you are running a local server.</p>';
  }
}

loadClubs();

document.getElementById('logout-btn').addEventListener('click', () => {
  localStorage.removeItem('loggedInUser');
  window.location.replace('signup.html');
});

function getUserPreferences() {
  return {
    interest: document.getElementById('interest').value,
    activity: document.getElementById('activity').value,
    setting: document.getElementById('setting').value,
    lgbtq: document.getElementById('lgbtq').value,
    community: document.getElementById('community').value,
    grade: document.getElementById('grade').value
  };
}

function matchClubs(prefs, allClubs) {
  return allClubs
    .map(club => {
      let score = 0;
      const reasons = [];

      if (prefs.interest && club.interests?.includes(prefs.interest)) {
        score += 3;
        reasons.push(prefs.interest);
      }

      if (prefs.activity && club.activities?.includes(prefs.activity)) {
        score += 2;
        reasons.push(prefs.activity);
      }

      if (prefs.setting && club.setting === prefs.setting) {
        score += 1;
        reasons.push(prefs.setting);
      }

      if (prefs.lgbtq === 'yes' && club.lgbtq) {
        score += 2;
        reasons.push('LGBTQ+ friendly');
      }

      if (prefs.community && club.communities?.includes(prefs.community)) {
        score += 2;
        reasons.push(prefs.community);
      }

      if (prefs.grade && club.grades?.includes(prefs.grade)) {
        score += 1;
      }

      return { ...club, score, reasons };
    })
    .filter(club => club.score > 0)
    .sort((a, b) => b.score - a.score);
}

function displayClubs(list) {
  const container = document.getElementById('results');
  container.innerHTML = '';

  if (list.length === 0) {
    container.innerHTML = '<p>No exact matches found. Try selecting "Any" for a few options or browse all clubs!</p>';
    return;
  }

  list.forEach(club => {
    const card = document.createElement('div');
    card.className = 'club-card';

    const matchInfo = club.reasons?.length
      ? `<p class="match-reasons">Matched: ${club.reasons.join(', ')}</p>`
      : '';

    card.innerHTML = `
      <h3>${club.name}</h3>
      ${matchInfo}
      <p><strong>Setting:</strong> ${club.setting || 'Various'}</p>
      <p><strong>Activities:</strong> ${(club.activities || []).join(', ')}</p>
    `;
    container.appendChild(card);
  });
}

document.getElementById('find-btn').addEventListener('click', () => {
  const prefs = getUserPreferences();
  const matches = matchClubs(prefs, clubs);
  displayClubs(matches);
});

document.getElementById('browse-btn').addEventListener('click', () => {
  displayClubs(clubs);
});

const thumbsUp = document.getElementById('thumbsUp');
const thumbsDown = document.getElementById('thumbsDown');

function setFeedback(selectedButton, otherButton) {
  const isAlreadySelected = selectedButton.classList.contains('active');

  selectedButton.classList.toggle('active', !isAlreadySelected);
  selectedButton.setAttribute('aria-pressed', String(!isAlreadySelected));
  otherButton.classList.remove('active');
  otherButton.setAttribute('aria-pressed', 'false');

  if (!isAlreadySelected) {
    selectedButton.classList.remove('sparkle');
    void selectedButton.offsetWidth;
    selectedButton.classList.add('sparkle');
  } else {
    selectedButton.classList.remove('sparkle');
  }
}

thumbsUp.addEventListener('click', () => {
  setFeedback(thumbsUp, thumbsDown);
});

thumbsDown.addEventListener('click', () => {
  setFeedback(thumbsDown, thumbsUp);
});