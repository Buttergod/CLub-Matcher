let clubs = [];
let clubDetails = {};

async function loadClubs() {
  try {
    const [clubsResponse, detailsResponse] = await Promise.all([
      fetch('./clubs.json'),
      fetch('./clubdisc.json')
    ]);
    if (!clubsResponse.ok) throw new Error('Failed to load clubs.json');
    if (!detailsResponse.ok) throw new Error('Failed to load clubdisc.json');

    const [clubsText, details] = await Promise.all([
      clubsResponse.text(),
      detailsResponse.json()
    ]);
    const clubsJson = clubsText.replace(/^\s*\/\*[\s\S]*?\*\//, '');
    clubs = JSON.parse(clubsJson);
    clubDetails = details.clubs || {};
  } catch (error) {
    console.error(error);
    document.getElementById('results').innerHTML =
      '<p>Could not load club information. Make sure you are running a local server and try again.</p>';
  }
}

loadClubs();

document.getElementById('logout-btn').addEventListener('click', () => {
  ClubAuth.logout();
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
    const card = document.createElement('article');
    card.className = 'club-card';

    const heading = document.createElement('h3');
    heading.textContent = club.name;
    card.appendChild(heading);

    if (club.reasons?.length) {
      const matchInfo = document.createElement('p');
      matchInfo.className = 'match-reasons';
      matchInfo.textContent = `Matched: ${club.reasons.join(', ')}`;
      card.appendChild(matchInfo);
    }

    const setting = document.createElement('p');
    const settingLabel = document.createElement('strong');
    settingLabel.textContent = 'Setting: ';
    setting.append(settingLabel, club.setting || 'Various');
    card.appendChild(setting);

    const activities = document.createElement('p');
    const activitiesLabel = document.createElement('strong');
    activitiesLabel.textContent = 'Activities: ';
    activities.append(activitiesLabel, (club.activities || []).join(', ') || 'Not specified');
    card.appendChild(activities);

    const details = clubDetails[club.name] || {};
    const expansion = document.createElement('details');
    expansion.className = 'club-details';
    const summary = document.createElement('summary');
    summary.textContent = 'More club information';
    expansion.appendChild(summary);

    appendClubDetail(expansion, 'What is it?', details.whatIsIt);
    appendClubDetail(expansion, 'Who is it for?', details.whoItsFor);
    appendClubDetail(expansion, 'When does it meet?', details.whenItMeets);
    appendClubDetail(
      expansion,
      'Sponsor(s)',
      Array.isArray(details.sponsors) ? details.sponsors.join(', ') : details.sponsors
    );
    appendClubDetail(expansion, 'Room number', details.roomNumber);
    card.appendChild(expansion);
    container.appendChild(card);
  });
}

function appendClubDetail(container, label, value) {
  const paragraph = document.createElement('p');
  const labelElement = document.createElement('strong');
  labelElement.textContent = `${label}: `;
  paragraph.append(labelElement, value || 'Not provided yet.');
  container.appendChild(paragraph);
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