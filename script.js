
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
async function getData() {
    try{
        userInfo.innerHTML = ""
    const nameofuser = usernameInput.value.trim()

    const url = `https://api.github.com/users/${nameofuser}`
      console.log('url',url);
      
    const response = await fetch(url)
    if(!response.ok) throw new Error ('something is wrong')
    const data = await response.json()
    console.log(data)
    console.log(data.repos_url);


    const repoUrl = data.repos_url
    const repoResponse = await fetch(repoUrl)
    if(!repoResponse.ok) throw new Error("can' find repos")
    const repoData = await repoResponse.json()
    console.log('repo:' ,repoData);

     const basicInfodiv = document.createElement('div')
    basicInfodiv.classList.add('basic-info')
    const basicInfoData = document.createElement('div')
    basicInfoData.classList.add('basicInfo-data')
    const basicInfoHeading = document.createElement('h2')
    basicInfoHeading.textContent = 'Basic User Info'
    basicInfoHeading.classList.add('basic-info-heading')
    const link = document.createElement('a')
    link.classList.add('linkofId')
    link.href= data.html_url
    link.target = '_blank';
    link.textContent = "visit profile" 
    const profilePic = document.createElement('img')
    profilePic.src=data.avatar_url
    profilePic.classList.add('profilePic')
    profilePic.onerror = () => {
    profilePic.src = '/fallback.png';
     };
     const name= document.createElement('h3')
     name.classList.add('name-user')
     name.textContent= data.name
     const bio = data.bio
     console.log('bio:',bio);
     const userBio = document.createElement('p')
     userBio.classList.add('userbio')
     userBio.textContent= `Bio: ${bio}`
     const locationdiv= document.createElement('div')
     locationdiv.classList.add('location-div')
    const locationOfUser = data.location
    console.log('location:',locationOfUser);
    
    const userLocation= document.createElement('p')
    userLocation.textContent=locationOfUser
     const LocationIcon = document.createElement('i')
     LocationIcon.classList.add('fa-solid', 'fa-location-dot','location-icon', 'icon')
     locationdiv.append(LocationIcon,userLocation)
     
     basicInfoData.append(name,userBio,locationdiv,link)
    // basicInfoData.append(link)
     basicInfodiv.append(profilePic,basicInfoData)



     const userStats = document.createElement('div')
     userStats.classList.add('user-stats')   
     
     const followers = document.createElement('div')
     followers.classList.add('stats-followers')
     const noOfFollowers = data.followers
     const followersHeading = document.createElement('h3')
     followersHeading.textContent = "Followers"
     followers.append(followersHeading,noOfFollowers)
     
     const following = document.createElement('div')
    following.classList.add('stats-following')
    const noOfFollowing = data.following
    const followingHeading = document.createElement('h3')
    followingHeading.textContent = "Following"
    following.append(followingHeading,noOfFollowing)


    const repos = document.createElement('div')
    repos.classList.add('stats-repos')
    const noOfRepos = data.public_repos
    const repoStatHeading = document.createElement('h3')
    repoStatHeading.textContent = "Public Repos"
    repos.append(repoStatHeading,noOfRepos)

     userStats.append(followers,following,repos)


    const userInfoHeading = document.createElement('h1')
    userInfoHeading.textContent='User Information'
    userInfoHeading.classList.add('userinfo-heading')
    
    userInfo.append(basicInfodiv)
    userInfo.append(userStats)

    
  }
    catch(error){ console.log(error);
    }
}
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



