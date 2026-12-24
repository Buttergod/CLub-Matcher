# ClubMatcher
# WIP

Ovr:

ClubMatcher is a website that is made for DRHS students. It takes an interactive quiz which then lets the student get a personalized list of top matching clubs at DRHs. This makes it easy for students to discover extracurriculars that they enjoy

Feat:

Interactive quiz: Students input main intreasts
Automatic club matchinfg: Filters and finds diffrent clubs and displays the matching clubs to the students
UI: Clean and friendly UI

Goals:

Created as an individual project and will be using Scrum methodology
Developed to meet the deadline(Feburary 1st)

Proposal:

For the CIT Project Showcase, I will develop the “Club Matcher” website which is designed to let students connect more to DRHS clubs and extracurriculars. It will take an interactive interest quiz and then generate a personalized list of top DRHS clubs. I plan to build this website independently and will attempt to finish by February 1st. Until then, I plan to get approved by Mrs. Norris, and therefore get acceptance for having my project be uploaded onto the official school platform. Once I build the website, I will refine and bug-test through multiple individuals.

### Flowchart for portals
```Plaintext
   +-----------------------+
   |   User enters info    |
   | (username + password) |
   +-----------+-----------+
               |
     [Sign Up] or [Log In]?
        /             \
       v               v
+--------------+  +------------------+
| Load "users" |  |   Load "users"   |
| array from   |  |   array from     |
| localStorage |  |   localStorage   |
+------+-------+  +--------+---------+
       |                   |
       v                   v
 Username taken?    Match user + pass?
   /        \         /          \
  Yes        No      No          Yes
  |          |       |            |
  v          v       v            v
[Alert]  [Push new] [Alert]  [Save user to]
"Taken"  {u, p, r}  "Wrong"  "currentUser"
          to array            in storage
             |                    |
             v                    v
        [Save back]       [Check user's role]
       to "users" in       /             \
       localStorage   "student"       "admin"
                          |               |
                          v               v
                    student.html     admin.html
                          \               /
                           v             v
                        [User clicks Logout]
                                 |
                                 v
                     localStorage.removeItem(
                          "currentUser")
                                 |
                                 v
                       Redirect to index.html
```

## Planned Functionalities & Roadmap

### High Priority (Important)
* **Real Backend & Authentication (Firebase or Supabase)**
  * **Leader & Admin Verification:** Verify club leaders and admins (similar to Instagram's verification badge) using an automated AI check or a backend checklist.
  * **Club Verification:** Require specific criteria—such as a club sponsor and meeting days—before a club is added.
* **Club Submission Form (Teachers & Club Leads)**
  * Restricted to verified accounts only so club info stays accurate and trustworthy.
* **Weighted Quiz Matching**
  * Display match percentages so students can see how strongly a club aligns with their interests.
* **Open Quiz, Gated Club Details**
  * No login required to take the quiz; require login only to view detailed club information.

### Nice to Have
* **Bookmarking Clubs:** Let students save favorite clubs locally on their device.
* **Search & Filter Bar:** Filter clubs quickly by meeting day (e.g., *"meets on Tuesdays"*) or category (e.g., *"art"*).
* **Visual Interest Tags & Icons:** Add simple icons for categories (e.g., a paintbrush for Art).
* **Student Feedback:** Add a *"Was this match helpful?"* thumbs-up/down prompt to improve matching.
* **Shareable Match Results:** Allow students to share their quiz results with friends.

### Low Priority (Mediocre)
* **Light/Dark Mode Toggle**
* **Custom Avatars**
* **Student Reviews**

# Code

###### Pseudocode python V1

```python
import ClubDatabaseModule  # Placeholder for the actual module that contains club data

print("Welcome to ClubMatcher!")

print("What is your main interest? Tech, arts, sports, science")  # Placeholder for user input (Will be actual cards for user to select)
userInterest = input()

matchingClubs = []
for club in ClubDatabaseModule.getAllClubs():
    if club.matches(userInterest):
        matchingClubs.append(club)

print("Here are the clubs that match your interests:")
print(matchingClubs)
```

###### Pseudocode python V2
```python
try:
    import ClubDatabaseModule  # type: ignore[import-not-found]
except ImportError:
    class _Club:
        def matches(self, _interest):
            return False

    class _ClubDatabaseModule:
        @staticmethod
        def getAllClubs():
            return []

    ClubDatabaseModule = _ClubDatabaseModule()

print("Welcome to ClubMatcher!")

print("What is your main interest? Tech, arts, sports, science")  # Placeholder for user input (Will be actual cards for user to select)
userInterest = input()

matchingClubs = []
for club in ClubDatabaseModule.getAllClubs():
    if club.matches(userInterest):
        matchingClubs.append(club)

print("Here are the clubs that match your interests:")
print(matchingClubs)
```
###### HTML Club Format
```javascript

        const clubs = [{
            name: "write club name here",
            interests: ["the tags for interests", "you can add multiple"],
            activities: ["the tags for activity", "you can add multiple"],
            setting: "group setting"
        }, {
```

## Quick Start

1. Install Github
```bash
winget install --id GitHub.cli
```
2. Check with version
```bash
gh --version
```
3. Login
```bash
gh auth login
```
4. Clone repo
```bash
gh repo clone Buttergod/CLub-Matcher
```
5. Open in VS Code
```bash
code CLub-Matcher
```
6. Open in localhost
```bash
python -m http.server 8000
```
7. Then go to:
http://localhost:8000/

```shortcut
Use CTRL + C to stop any processes in the terminal. 
```

## Github Pages

https://buttergod.github.io/CLub-Matcher/
