
const searchBtn = document.getElementById('searchBtn')
const usernameInput = document.getElementById('username')
const userInfo = document.getElementById('userInfo')

searchBtn.addEventListener('click',(e)=>{
    e.preventDefault();
    console.log('button clicked');
    
    const username= usernameInput.value.trim()
    console.log('username entered :',username);
    
      getData();
          usernameInput.value=""

})
// async function getData() {
//     try{
//         userInfo.innerHTML = ""
//     const nameofuser = usernameInput.value.trim()

//     const url = `https://api.github.com/users/${nameofuser}`
//       console.log('url',url);
      
//     const response = await fetch(url)
//     if(!response.ok) throw new Error ('something is wrong')
//     const data = await response.json()
//     console.log(data)
//     console.log(data.repos_url);


//     const repoUrl = data.repos_url
//     const repoResponse = await fetch(repoUrl)
//     if(!repoResponse.ok) throw new Error("can' find repos")
//     const repoData = await repoResponse.json()
//     console.log('repo:' ,repoData);

//      const basicInfodiv = document.createElement('div')
//     basicInfodiv.classList.add('basic-info')
//     const basicInfoData = document.createElement('div')
//     basicInfoData.classList.add('basicInfo-data')
//     const basicInfoHeading = document.createElement('h2')
//     basicInfoHeading.textContent = 'Basic User Info'
//     basicInfoHeading.classList.add('basic-info-heading')
//     const link = document.createElement('a')
//     link.classList.add('linkofId')
//     link.href= data.html_url
//     link.target = '_blank';
//     link.textContent = "visit profile" 
//     const profilePic = document.createElement('img')
//     profilePic.src=data.avatar_url
//     profilePic.classList.add('profilePic')
//     profilePic.onerror = () => {
//     profilePic.src = '/fallback.png';
//      };
//      const name= document.createElement('h3')
//      name.classList.add('name-user')
//      name.textContent= data.name
//      const bio = data.bio
//      console.log('bio:',bio);
//      const userBio = document.createElement('p')
//      userBio.classList.add('userbio')
//      userBio.textContent= `Bio: ${bio}`
//      const locationdiv= document.createElement('div')
//      locationdiv.classList.add('location-div')
//     const locationOfUser = data.location
//     console.log('location:',locationOfUser);
    
//     const userLocation= document.createElement('p')
//     userLocation.textContent=locationOfUser
//      const LocationIcon = document.createElement('i')
//      LocationIcon.classList.add('fa-solid', 'fa-location-dot','location-icon', 'icon')
//      locationdiv.append(LocationIcon,userLocation)
     
//      basicInfoData.append(name,userBio,locationdiv,link)
//     // basicInfoData.append(link)
//      basicInfodiv.append(profilePic,basicInfoData)



//      const userStats = document.createElement('div')
//      userStats.classList.add('user-stats')   
     
//      const followers = document.createElement('div')
//      followers.classList.add('stats-followers')
//      const noOfFollowers = data.followers
//      const followersHeading = document.createElement('h3')
//      followersHeading.textContent = "Followers"
//      followers.append(followersHeading,noOfFollowers)
     
//      const following = document.createElement('div')
//     following.classList.add('stats-following')
//     const noOfFollowing = data.following
//     const followingHeading = document.createElement('h3')
//     followingHeading.textContent = "Following"
//     following.append(followingHeading,noOfFollowing)


//     const repos = document.createElement('div')
//     repos.classList.add('stats-repos')
//     const noOfRepos = data.public_repos
//     const repoStatHeading = document.createElement('h3')
//     repoStatHeading.textContent = "Public Repos"
//     repos.append(repoStatHeading,noOfRepos)

//      userStats.append(followers,following,repos)


//     const userInfoHeading = document.createElement('h1')
//     userInfoHeading.textContent='User Information'
//     userInfoHeading.classList.add('userinfo-heading')
    
//     userInfo.append(basicInfodiv)
//     userInfo.append(userStats)

    
//   }
//     catch(error){ console.log(error);
//     }
// }
// async function displayData() {
//     const basicInfodiv = document.createElement('div')
//     basicInfodiv.classList.add('basic-info')
//     const link = document.createElement('a')
//     link.classList.add('linkofId')
//     const profilePic = document.createElement('img')
//     profilePic.src=''
//     profilePic.classList.add('profilePic')
//     profilePic.onerror = () => {
//     profilePic.src = '/fallback.png';
//      };
//      const name= document.createElement('h2')
//      name.classList.add('name-user')
//      document.basicInfodiv.append(profilePic)
//      document.basicInfodiv.append(name)
//      document.basicInfodiv.append(link)
//      document.userInfo.append(basicInfodiv)

// }
async function getData() {
  try {
    userInfo.innerHTML = "";

    // show spinner while fetching
    const spinner = document.createElement("div");
    spinner.classList.add("spinner");
    userInfo.appendChild(spinner);

    const nameofuser = usernameInput.value.trim();
    if (!nameofuser) {
      spinner.remove();
      return;
    }

    const url = `https://api.github.com/users/${nameofuser}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("User not found");
    const data = await response.json();

    console.log("User data:", data);

    // clear spinner once data arrives
    userInfo.innerHTML = "";

    // ────────── Basic Info ──────────
    const basicInfodiv = document.createElement("div");
    basicInfodiv.classList.add("basic-info");

    const basicInfoData = document.createElement("div");
    basicInfoData.classList.add("basicInfo-data");

    const profilePic = document.createElement("img");
    profilePic.src = data.avatar_url;
    profilePic.classList.add("profilePic");
    profilePic.onerror = () => {
      profilePic.src = "/fallback.png";
    };

    const name = document.createElement("h3");
    name.classList.add("name-user");
    name.textContent = data.name || "No name provided";

    const userBio = document.createElement("p");
    userBio.classList.add("userbio");
    userBio.textContent = `Bio: ${data.bio || "Not available"}`;

    const locationdiv = document.createElement("div");
    locationdiv.classList.add("location-div");
    const LocationIcon = document.createElement("i");
    LocationIcon.classList.add(
      "fa-solid",
      "fa-location-dot",
      "location-icon",
      "icon"
    );

    const userLocation = document.createElement("a");
    if (data.location) {
      userLocation.href = `https://www.google.com/maps/search/${encodeURIComponent(
        data.location
      )}`;
      userLocation.target = "_blank";
      userLocation.textContent = data.location;
      userLocation.title = "View on Google Maps";
    } else {
      userLocation.textContent = "Location not available";
    }
    locationdiv.append(LocationIcon, userLocation);

    const link = document.createElement("a");
    link.classList.add("linkofId");
    link.href = data.html_url;
    link.target = "_blank";
    link.textContent = "Visit Profile";

    basicInfoData.append(name, userBio, locationdiv, link);
    basicInfodiv.append(profilePic, basicInfoData);

    // ────────── Stats ──────────
    const userStats = document.createElement("div");
    userStats.classList.add("user-stats");

    const makeStatBox = (title, value) => {
      const box = document.createElement("div");
      box.classList.add("stat-box");
      const heading = document.createElement("h3");
      heading.textContent = title;
      const val = document.createElement("p");
      val.textContent = value;
      box.append(heading, val);
      return box;
    };

    const followers = makeStatBox("Followers", data.followers);
    const following = makeStatBox("Following", data.following);
    const repos = makeStatBox("Public Repos", data.public_repos);
    userStats.append(followers, following, repos);

    // ────────── Top 5 Repositories ──────────
    const repoResponse = await fetch(data.repos_url);
    if (!repoResponse.ok) throw new Error("Cannot fetch repos");
    const repoData = await repoResponse.json();

    const topRepos = repoData
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 5);

    const repoSection = document.createElement("div");
    repoSection.classList.add("top-repos");
    const repoHeading = document.createElement("h2");
    repoHeading.textContent = "Top 5 Repositories";
    repoSection.appendChild(repoHeading);

    const repoList = document.createElement("ul");
    topRepos.forEach((repo) => {
      const li = document.createElement("li");
      const repoLink = document.createElement("a");
      repoLink.href = repo.html_url;
      repoLink.target = "_blank";
      repoLink.innerHTML = `${repo.name}`;
      li.appendChild(repoLink);
      repoList.appendChild(li);
    });
    repoSection.appendChild(repoList);

    // ────────── Final Append ──────────
    const userInfoHeading = document.createElement("h1");
    userInfoHeading.textContent = "User Information";
    userInfoHeading.classList.add("userinfo-heading");

    userInfo.append(userInfoHeading, basicInfodiv, userStats, repoSection);
  } catch (error) {
    console.error(error);
    userInfo.innerHTML = `<p class="error">❌ Could not fetch user data</p>`;
  }
}



