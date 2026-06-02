/* Title: TikTok Password Validator (Password Strength Checker)

Program Summary: This program was created to check if their password meets a minimum requirement, using 7 different traversal methods.
Summary: This program will help the user create a strong password by checking its strength, and will tell them exactly what to fix if it's not strong enough. It also lets one create an account and log into it.

Program Element List: (concept/syntax -- description/application)
1. labels (ex. returnToLine___) -- used to return to a specific line in the code, can be used like a do-while loop
2. String.raw -- used to print ASCII art without any escape characters
  3. For in -- *** Not used yet ***
4. For of -- used to loop through an object (specifically the localStorage) -> can be used for arrays as well.
  5. For each -- *** Not used yet ***
6. localStorage -- used to store the user's username and password in a way that the info doesn't get deleted when the page is refreshed
7. JSON.stringify -- used to convert the array into a string so that it can be stored in localStorage
8. JSON.parse -- used to convert the string back into an array so that it can be used in the program
9. %c -- used to change the colour of the text in the console 
10. nested ternaries -- used to check if the user input is valid, and if it is, it will run the next part of the code, can get complicated depending on how many are nested

Authors: Amy Buchler, Eddie M. de Oliveira, Hannah Ho(?)
Version: 19999999999999999999.9999999999.9999999999999   (Major.Minor.Patch)
Date (Last Updated): 02/04/2026
 */





/* Functions
Summary: Runs the program once the page is loaded
@parms: none
@return: none
*/
function runProgram() {

  let HTMLorJSchoice = " ";
  let loginOrCreate, tryAgain, userPassword, validPassword, loginResult, YesOrNo, ouiOuNon;
  linesArray[0] = "AdminAccount1!|AdminAccount1!@gmail.com|AdminAccount1!";



  saveFile();



  programsTitle();



  programsWelcome();



  programsIntro();



  programsExplanation();



  do {

    HTMLorJSchoice = prompt("Would you like to create an account using prompts like these, or via the HTML page? \n(Please choose either 'HTML' or 'JS')");



    (HTMLorJSchoice == undefined) ? HTMLorJSchoice = " " : HTMLorJSchoice = HTMLorJSchoice.toUpperCase(); // end of if statement (checks if user input is undefined)



    switch (HTMLorJSchoice) {

      case "HTML":
      case "HTML PAGE":
      case "PAGE":
      case "H":
      case "1":

        HTMLorJSchoice = "HTML";
        break;

      case "JS":
      case "JAVASCRIPT":
      case "PROMPTS":
      case "J":
      case "2":

        HTMLorJSchoice = "JS"
        break;

      default:

        console.log("Please enter either HTML or JS");
        break;

    } // end of switch statement (checks if user input is either HTML or JS)
  } while ((HTMLorJSchoice !== "HTML") && (HTMLorJSchoice !== "JS")); // end of do-while loop (waits for user to input either HTML or JS)

  console.log("Would you like to create an account using prompts like these, or via the Html page? \nYou chose to create your account using", HTMLorJSchoice + ".");



  if (HTMLorJSchoice === "HTML") { thankYou(); return; } // end of if statement (skips the rest of the function if user chose HTML)



  do {

    loginOrCreate = ((prompt("Would you like to create an account, or log in to an existing one? \n(Please choose either 'create' or 'login')")) || ("smth to keep error from happening"));



    switch (loginOrCreate.toLowerCase()) {

      case "create":
      case "c":
      case "make":
      case "create an account":
      case "make an account":
      case "1":

        loginOrCreate = "create";
        break;

      case "login":
      case "l":
      case "log in":
      case "login to an existing account":
      case "log in to an existing account":
      case "2":

        loginOrCreate = "login";
        break;

      default:

        console.log("Please enter either 'create' or 'login'");

    } // end of switch statement (checks if user input is either create or login)
  } while ((loginOrCreate !== "create") && (loginOrCreate !== "login")); // end of do-while loop (waits for user to input either create or login)

  console.log("Would you like to create an account, or login to an existing one? \nYou chose to", loginOrCreate + ".");
  console.log("%c" + "========================================================================================================================================================\n" +
    "%c" + "========================================================================================================================================================",
    "color: #2af0ea;", "color: #fe2858;");



  if (loginOrCreate === "login") {



    do {

      tryAgain = false;
      [loginResult, userPassword] = loginToAccount("JS");



      if (loginResult == "Login accepted.") {

        alert(loginResult);
        console.log(loginResult);

        document.getElementById("myPopup").style.display = "none";
        document.getElementById("signingPopup").style.display = "none";

      } else {

        console.log(loginResult + " Would you like to try again?");
        YesOrNo = confirm(loginResult + " Would you like to try again?");



        if (YesOrNo) {

          console.log("You clicked OK!");
          tryAgain = true;

        } else {

          console.log("You clicked Cancel! Would you like to create an account instead?");

          ouiOuNon = confirm("Would you like to create an account instead?");



          if (ouiOuNon) {

            let jaOrderNein, smth;

            console.log("You clicked OK!");

            [validPassword, smth, smth, userPassword] = makeUserAccount("JS", "all", false, "", "", "");

            jaOrderNein = confirm("Would you like to log in to your newly made account? \n(Click 'OK' to log in, or 'Cancel' to exit the program)");



            (jaOrderNein) ? loginToAccount("JS") : console.log("You clicked Cancel! \nPrompts will end now, mostly bc idk what you want.");

          } else {

            console.log("You clicked Cancel! \nWHAT DO YOU WANT FROM ME MAN???");
            alert("WHAT DO YOU WANT FROM ME MAN??? \nBRUV HUMANS SUCK.");

          } // end of if statement (runs makeUserAccount() if user clicks "OK")
        } // end of if statement (runs loginToAccount() if user clicks "OK")
      } // end of if statement (checks if login is accepted)
    } while (tryAgain); // end of do-while loop (waits for user to input a valid username, email and password)

  } else {

    [validPassword, [userName, userEmail, userPassword]] = makeUserAccount("JS", "all", false, "", "", ""); // Instructions? Can be just notifications?

    alert("Now you can log in to your newly made account!");
    console.log("Now you can log in to your newly made account!");

    [validPassword, userPassword] = loginToAccount("JS");

  } // end of if statement (checks if user input is either create or login)



  (validPassword == "Login accepted.") ? runTrueProgram(userPassword) : console.log("You clicked Cancel! \nPrompts will end now, mostly bc idk what you want.");



  thankYou();

} // end of function (runProgram) 





/* 
Summary: Outputs the ASCII title of the program
@parms: none
@return: none
*/
function programsTitle() {

  console.log(String.raw`
::::::::***:::: 
::::::::    *::
::::::::  :.  : ______  __  __  _  ______  __  __  _  _  ____   ____   __   ____  ____  _  _   __  ____  ____    _  _   __   __    __  ____    __  ____  __  ____ 
:::***::  :::::(__  __)(  )(  |/ )(__  __)/  \(  |/ )(/ ( ___) (  _ \ / _\ / ___)/ ___)/ )( \ /  \(  _ \(    \  / )( \ / _\ (  )  (  )(    \  / _\(_  _)/  \(  _ \
:*  ..::  :::::   )(    )(  )   (    )(  (  O ))   (     \__ \ |  __//    \\___ \\___ \\ /\ /(  O )   _/|  D  ) \ \/ //    \| |___ )( |  D  )/    \ )( (  O )   _/
:  :::::  :::::  (__)  (__)(__|\_)  (__)  \__/(__|\_)   (____/ (__)  \_/\_/(____/(____/(_/\_) \__/(__\_)(____/   \__/ \_/\_/\____/(__)(____/ \_/\_/(__) \__/(__\_)
:.  ***  .:::::
:::.....:::::::
`);

} // end of function (programsTitle)





/* 
Summary: Outputs the welcome message of the program
@parms: none
@return: none
*/
function programsWelcome() {

  const borderColor = "color: #040404;";
  const tealColor = "color: #2af0ea;";
  const redColor = "color: #fe2858;";



  console.log(
    "%c" +
    "                                                         ╔═══════════════════════════════════════════════════════════╗\n" +
    "                                                         ║         %cWelcome to the TikTok Password Validator!%c         ║\n" +
    "                                                         ║         %cYour first step to a more secure account!%c         ║\n" +
    "                                                         ╚═══════════════════════════════════════════════════════════╝",
    borderColor, tealColor, borderColor, redColor, borderColor
  );

} // end of function (programsWelcome)





/* 
Summary: Outputs the intro message of the program
@parms: none
@return: none
*/
function programsIntro() {

  console.log(`
This program will:
  
  - Allow you to create an account or login to an existing one
  - Help you create a strong password by checking its strength
  - Tell you exactly what to fix if it's not strong enough
  `);

} // end of function (programsIntro)





/* 
Summary: Outputs the explanation message of the program
@parms: none
@return: none
*/
function programsExplanation() {

  const redColor = "color: #fe2858;"
  const tealColor = "color: #2af0ea;"



  console.log(`
We calculate the stength of your password based on the following criteria:
  
  - At least 8 characters long
  - At least one uppercase letter
  - At least one lowercase letter
  - At least one number
  - At least one special character
  - No spaces

It is important for you to have a stong password, so that you don't get hacked!`);

  console.log(
    "%c ========================================================================================================================================================\n" +
    "%c ========================================================================================================================================================",
    tealColor, redColor);

} // end of function (programsExplanation)





/* 
Summary: helps the user create an account (either with HTML or with JS)
@parms: {string} HTMLorJSchoice - user's chosen method to interact with page
        {string} changeThis - what the user wants to change
        {boolean} usesDCE - if the user used doubleCheckEverything or not
        {string} userName - the username the user inputted
        {string} userEmail - the email the user inputted  
        {string} userPassword - the password the user inputted
@return:{boolean} validPassword - if the password is valid or not}
        {string} userName - the username the user inputted
        {string} userEmail - the email the user inputted
        {string} userPassword - the password the user inputted
*/ // makeUserAccount("HTML", "all", false, "", "", "");   <--- AMY this is for you (HTML)  
function makeUserAccount(HTMLorJSchoice, changeThis, usesDCE, userName, userEmail, userPassword) {

  let validPassword, continueFunction, passwordMinimumAchieved, tikTokAccount;
  let youFuckedUp = "";



  if (HTMLorJSchoice === "HTML") {

    userName = document.getElementById("signUpUsername").value;
    userEmail = document.getElementById("signUpEmail").value;
    userPassword = document.getElementById("signUpPassword").value;



    ((userName.length < 8) || (userName.includes(" "))) ? alert("Please enter a valid username in the 'username' box below. \nIt must be at least 8 characters long, and must not contain any spaces.") :
      (checkEmail(userEmail) == false) ? alert("Please enter a valid email in the 'email' box below. \nIt must be in the format of _____@_____.com, and must not contain any spaces.") :
        (checkPassword(userPassword, "")[1] == false) ? alert("Please enter a valid password in the 'password' box below. \nIt must be at least 8 characters long, and must not contain any spaces. \nIt must also contain at least one uppercase letter, one lowercase letter, one number, and one special character.") : continueFunction = true;



    if (continueFunction != true) { return false; } // end of if statement (checks if user input is valid)

    console.log("Your username is " + userName + ", your email is " + userEmail + " and your password is " + userPassword);

  } else if (HTMLorJSchoice === "JS") {

    let isEmail;
    let firstRunThrough = true



    if ((changeThis == "userName") || (changeThis == "all")) {



      do {



        (firstRunThrough) ? userName = (prompt("Please enter your username below. \n   It must be at least 8 characters long, and must not contain any spaces. \n   Please make sure it is something you can remember.") || " ") : userName = (prompt("Please enter a VALID username below. \n   It must be AT LEAST 8 CHARACTERS LONG, and must NOT CONTAIN ANY SPACES. \n   Please make sure it is something you can remember.") || " ");

        firstRunThrough = false;

      } while ((userName == "") || (userName == undefined) || (userName == null) || (userName.length < 8) || (userName.includes(" "))); // end of do-while loop (waits for user to input a valid username)

      console.log("Please enter a valid username below (8 characters minimum, no spaces). \nYou chose to name your account", userName + ".");

    } // end of if statement (helps changeThis runs properly)



    if ((changeThis == "userEmail") || (changeThis == "all")) {



      do {

        userEmail = (prompt("Username: " + userName + " \nPlease enter your email: (_____@_____.com) \nPlease do not include spaces!") || " ");
        isEmail = checkEmail(userEmail);

      } while ((userEmail == "") || (userEmail == undefined) || (userEmail == null) || (isEmail == false)); // end of do-while loop (waits for user to input a valid email)

      console.log("Please enter your email: (_____@_____.com, please do not include spaces) \nYou chose to use the email", userEmail + ".");

    } // end of if statement (helps changeThis runs properly)



    if ((changeThis == "userPassword") || (changeThis == "all")) {



      do {

        userPassword = (prompt("Username: " + userName + ",    Email: " + userEmail + " \nPlease enter your password: (follow the criteria above on the console, if you cannot access it, type in 'help')" + youFuckedUp, userPassword) || " ");



        if (userPassword == "help") {

          userPassword = (prompt("Username: " + userName + ",     Email: " + userEmail + " \nPlease enter your password: (It must be: \n   - At least 8 characters long \n   - At least one uppercase letter \n   - At least one lowercase letter \n   - At least one number \n   - At least one special character \n   - No spaces)" + youFuckedUp, userPassword) || " ");

        } // end of if statement (checks if user input is "help")

        [passwordMinimumAchieved, validPassword] = checkPassword(userPassword, false);



        if (!validPassword) {

          youFuckedUp = "\n\nYour password: ";



          if (!passwordMinimumAchieved[0]) { youFuckedUp += "\n- needs at least one uppercase letter"; } // end of if statement (tells you what went wrong if password is not valid)



          if (!passwordMinimumAchieved[1]) { youFuckedUp += "\n- needs at least one lowercase letter"; } // end of if statement (tells you what went wrong if password is not valid)



          if (!passwordMinimumAchieved[2]) { youFuckedUp += "\n- needs at least one number"; } // end of if statement (tells you what went wrong if password is not valid)



          if (!passwordMinimumAchieved[3]) { youFuckedUp += "\n- needs at least one special character"; } // end of if statement (tells you what went wrong if password is not valid)



          if (!passwordMinimumAchieved[4]) { youFuckedUp += "\n- needs to be at least 8 characters long"; } // end of if statement (tells you what went wrong if password is not valid)



          if (!passwordMinimumAchieved[5]) { youFuckedUp += "\n- cannot be a common password"; } // end of if statement (tells you what went wrong if password is not valid)



          if (!passwordMinimumAchieved[6]) { youFuckedUp += "\n- cannot contain spaces"; } // end of if statement (tells you what went wrong if password is not valid)

        } else { youFuckedUp = ""; } // end of if statement (tells you what went wrong if password is not valid)
      } while (!validPassword);// end of do-while loop (waits for user to input a valid password)
    } // end of if statement (helps changeThis runs properly)

    console.log("Your username is " + userName + " and your email is " + userEmail + " and your password is " + userPassword);

    [userName, userEmail, userPassword] = doubleCheckEverything(userName, userEmail, userPassword);

  } // end of if statement (checks if user is using HTML or JS)



  if (usesDCE == false) {

    tikTokAccount = (userName + "|" + userEmail + "|" + userPassword);



    if (!(findAccountByUserName(tikTokAccount)[0])) {

      alert("Your account has been created!");
      console.log("Your account has been created!");

      //localStorage.setItem(("user" + localStorage.length), JSON.stringify(tikTokAccount));
      addEntry(tikTokAccount);
      saveFile();

    } else {

      let yeOrNah = confirm("This account (same username) already exists, would you like to log in instead? \n(Click 'OK' to log in, or 'Cancel' to create a new account)");



      console.log("This account (same username) already exists, would you like to log in instead? \n(Click 'OK' to log in, or 'Cancel' to create a new account) \nYou said:", yeOrNah);



      (yeOrNah) ? loginToAccount(HTMLorJSchoice) : makeUserAccount(HTMLorJSchoice, "all", false, "", "", ""); // end of ternary statement (checks if user wants to log in or create a new account)

    } // end of if statement (checks if account already exists)
  } // end of if statement (checks if user used doubleCheckEverything)

  return [validPassword, ((changeThis == "all") ? [userName, userEmail, userPassword] : (changeThis == "userName") ? userName : (changeThis == "userEmail") ? userEmail : userPassword)];

} // end of function (makeUserAccount)





/*
Summary: checks if the user's inputted email is valid
@parms: {string} userEmailOG - the email the user inputted
@return: {boolean} isEmail - if it is an email or not
*/
function checkEmail(userEmailOG) {

  let isEmail;



  if (userEmailOG.includes(" ")) { return false; } // end of if statement (checks if user input contains a space)

  userEmailOG = userEmailOG.toLowerCase();



  if (((userEmailOG.includes("@outlook.com")) || (userEmailOG.includes("@gmail.com")) || (userEmailOG.includes("@yahoo.com")) || (userEmailOG.includes("@hotmail.com")) || (userEmailOG.includes("@icloud.com")) || (userEmailOG.includes("@protonmail.com")) || (userEmailOG.includes("@aol.com")) || (userEmailOG.includes("@zoho.com")) || (userEmailOG.includes("@mail.com")) || (userEmailOG.includes("@yandex.com")) || (userEmailOG.includes("@gmx.com")) || (userEmailOG.includes("@tutanota.com")) || (userEmailOG.includes("@sd44.ca"))) && (userEmailOG[0] !== "@")) {

    isEmail = true;

  } else {

    isEmail = false;

  } // end of if statement (checks if user input is a valid email)

  return isEmail;

} // end of function (checkEmail)





/*
Summary: checks if the user's password is valid
@parms: {string} userPassword - the password the user inputted
        {boolean} validPassword - if the password is valid or not
@return: {boolean} validPassword - if the password is valid or not
         {boolean} passwordMinimumAchieved - if the password meets the minimum requirements or not
*/
function checkPassword(userPassword, validPassword) {

  let passwordMinimumAchieved = [false, false, false, false, false, false, false];
  let passwordMinimumAchievedNums;



  passwordMinimumAchieved[0] = checkUpperCase(userPassword, validPassword);
  passwordMinimumAchieved[1] = checkLowerCase(userPassword, validPassword);
  passwordMinimumAchieved[2] = checkNumbers(0, userPassword, validPassword);
  passwordMinimumAchieved[3] = checkSpecialCharacters(userPassword);
  passwordMinimumAchieved[4] = checkLength(userPassword, validPassword);
  passwordMinimumAchieved[5] = doesntInclude(0, userPassword, validPassword);
  passwordMinimumAchieved[6] = controlWhiteSpace(userPassword);



  passwordMinimumAchievedNums = passwordMinimumAchieved.reduce((sum, n) => sum + n, 0);



  (passwordMinimumAchievedNums === 7) ? validPassword = true : validPassword = false; // end of ternary statement (checks if password meets all requirements)

  return [passwordMinimumAchieved, validPassword];

} // end of function (checkPassword)





/*
Summary: checks to see if the user's password has at least one upper case letter
@parms: {string} userPassword - the password the user inputted
        {boolean} validPassword - if the password is valid or not
@return: {boolean} validPassword - if the password is valid or not
*/
function checkUpperCase(userPassword, validPassword) {



  if (userPassword === (userPassword.toLowerCase())) {

    return validPassword = false;

  } else {

    return validPassword = true;

  } // end of if statement (checks if password has at least one upper case letter)
} // end of function (checkUpperCase)





/*
Summary: checks to see if the user's password has at least one lower case letter
@parms: {string} userPassword - the password the user inputted
        {boolean} validPassword - if the password is valid or not
@return: {boolean} validPassword - if the password is valid or not
*/
function checkLowerCase(userPassword, validPassword) {



  if ((userPassword === (userPassword.toUpperCase()))) {

    return validPassword = false;

  } else {

    return validPassword = true;

  } // end of if statement (checks if password has at least one lower case letter)
} // end of function (checkLowerCase)





/*
Summary: checks to see if the user's password has at least one number
@parms: {string} userPassword - the password the user inputted
        {boolean} validPassword - if the password is valid or not
@return: {boolean} validPassword - if the password is valid or not
*/
function checkNumbers(i, userPassword, validPassword) {

  let numbersInt = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];



  if (i >= numbersInt.length) { return false; } // end of if statement (checks if password has at least one number)



  if (userPassword.includes(numbersInt[i])) {

    return validPassword = true;

  } else {

    if (i >= numbersInt.length) { return validPassword = false; } else { return checkNumbers(i + 1, userPassword, validPassword); }

  } // end of if statement (checks if password has at least one number)
} // end of function (checkNumbers)





/*
Summary: checks if the password has at least one special character
@parms: {string} userPassword - the password the user inputted
@return: {boolean} if the password is valid or not
*/
function checkSpecialCharacters(userPassword) {

  let specialCharacters = ["!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "-", "_", "=", "+", "[", "]", "{", "}", ";", ":", "'", "<", ">", ",", "/", "?", "|", "~", "`", ".", `"`, "\\"];



  for (let i = 0; i < specialCharacters.length; i++) {



    if (userPassword.includes(specialCharacters[i])) {

      return true;

    } // end of if statement (checks if password has at least one special character)
  } // end of for loop (checks if password has at least one special character)

  return false;

} // end of function (checkSpecialCharacters)





/*
Summary: checks the length of the password
@parms: {string} userPassword - the password the user inputted
        {boolean} validPassword - if the password is valid or not
@return: {boolean} validPassword - if the password is valid or not
*/
function checkLength(userPassword, validPassword) {



  if (userPassword.length >= 8) {

    validPassword = true

  } else {

    validPassword = false

  } // end of if else statement (checks if password is at least 8 characters long)

  return validPassword;

} // end of function (checkLength)





/*
Summary: checks to make sure that the password is not/ doesn't include a basic password (word)
@parms:  {int} i - the index of the array that is being checked
         {string} userPassword - the password the user inputted
@return: {boolean} if the password is valid or not
*/
function doesntInclude(i, userPassword) {

  const basicPasswords = ["password", "12345678", "qwerty", "abc123", "admin", "welcome", "monkey", "letmein", "password1", "123456789", "football", "iloveyou", "123456"];



  if (userPassword.includes(basicPasswords[i])) {

    return false;

  } else {

    return ((basicPasswords[i] === undefined) ? true : doesntInclude(i + 1, userPassword))

  } // end of if statement (checks if password is not basic)
} // end of function (doesntInclude)





/*
Summary: checks to make sure that the password does not have any spaces
@parms: {string} userPassword - the password the user inputted
@return: {boolean} if the password is valid or not
*/
function controlWhiteSpace(userPassword) {

  if (userPassword.includes(" ")) { return false; } else { return true; } // end of if statement (checks if password has a space)

} // end of function (controlWhiteSpace)





/*
Summary: checks to make sure that the user wants to create an account with the information they input
@parms: {string} userName - the username the user inputted
        {string} userEmail - the email the user inputted
        {string} userPassword - the password the user inputted
@return:{string} userName - the username the user inputted
        {string} userEmail - the email the user inputted
        {string} userPassword - the password the user inputted
*/
function doubleCheckEverything(userName, userEmail, userPassword) {

  let simOuNao;
  let changeThis = null;



  simOuNao = confirm("Are you sure you want to create an account with the following information? \nUsername: " + userName + "\nEmail: " + userEmail + "\nPassword: " + userPassword);

  console.log("Are you sure you want to create an account with the following information? \nUsername: " + userName + "\nEmail: " + userEmail + "\nPassword: " + userPassword);



  if (simOuNao) { console.log("You clicked OK!"); } else {

    console.log("You clicked Cancel!");



    do {

      let changeWhat = (parseInt(prompt("Would you like to change the username (1), email (2) or password (3)? \nFeel free to write multiple numbers if you would like to change more than one thing (ex. 123 -> all) \nPLEASE keep the numbers in order (ex. 132 -> invalid)")));



      switch (changeWhat) {

        case 1:

          changeThis = "userName";
          [validPassword, userName] = makeUserAccount("JS", changeThis, true, userName, userEmail, userPassword);

          break;

        case 2:

          changeThis = "userEmail";
          [validPassword, userEmail] = makeUserAccount("JS", changeThis, true, userName, userEmail, userPassword);
          break;

        case 3:

          changeThis = "userPassword";
          [validPassword, userPassword] = makeUserAccount("JS", changeThis, true, userName, userEmail, userPassword);
          break;

        case 12:

          changeThis = "userName";
          [validPassword, userName] = makeUserAccount("JS", changeThis, true, userName, userEmail, userPassword);
          changeThis = "userEmail";
          [validPassword, userEmail] = makeUserAccount("JS", changeThis, true, userName, userEmail, userPassword);
          break;

        case 13:

          changeThis = "userName";
          [validPassword, userName] = makeUserAccount("JS", changeThis, true, userName, userEmail, userPassword);
          changeThis = "userPassword";
          [validPassword, userPassword] = makeUserAccount("JS", changeThis, true, userName, userEmail, userPassword);
          break;

        case 23:

          changeThis = "userEmail";
          [validPassword, userEmail] = makeUserAccount("JS", changeThis, true, userName, userEmail, userPassword);
          changeThis = "userPassword";
          [validPassword, userPassword] = makeUserAccount("JS", changeThis, true, userName, userEmail, userPassword);
          break;

        case 123:

          changeThis = "all";
          [validPassword, [userName, userEmail, userPassword]] = makeUserAccount("JS", changeThis, true, userName, userEmail, userPassword);
          break;

        default:

          changeThis = null;
          alert("Please enter a valid NUMBER.");
          console.log("You entered an invalid number.");
          break;

      } // end of switch statement (checks what the user wants to change)
    } while (changeThis == null); // end of do-while loop (waits for user to input a valid number)
  } // end of if statement (checks if user clicked OK or Cancel)

  return [userName, userEmail, userPassword];

} // end of function (doubleCheckEverything) //(Are you cure you want these items? confirm)





/* 
Summary: log in to account for both js and html
@parms: {string} htmlOrJS - user's chosen method to interact with page
@return:{string} errorMessage - the message showed whether if the info matches or not
        {string} userPassword - the password the user inputted
*/
function loginToAccount(htmlOrJS) {

  let tikTokAccount/*(userName + "|" + userEmail + "|" + userPassword)*/; // TEMPLATE
  let userName, userEmail, userPassword, errorMessage, accountDoesExist, storedAccount;



  //readFile();
  loadFile();



  if (htmlOrJS == "HTML") {

    userName = document.getElementById("loginUsername").value;
    userEmail = document.getElementById("loginEmail").value;
    userPassword = document.getElementById("loginPassword").value;

  } else {

    userName = (prompt("Please enter your username: \n(If you would like to exit the program, please click 'Cancel')") || " ");
    userEmail = (prompt("Username: " + userName + " \nPlease enter your email: ") || " ");
    userPassword = (prompt("Username: " + userName + ",   Email: " + userEmail + "\nPlease enter your password: ") || " ");

    console.log("Your username is:", userName, ", your email is:", userEmail, "and your password is:", userPassword);
    console.log("%c" + "========================================================================================================================================================\n" +
      "%c" + "========================================================================================================================================================",
      "color: #2af0ea;", "color: #fe2858;");

  } // end of if statement (checks if user is using HTML or JS) 


  tikTokAccount = (userName + "|" + userEmail + "|" + userPassword);
  [accountDoesExist, storedAccount] = findAccountByUserName(tikTokAccount);


  if (accountDoesExist) {

    (storedAccount == tikTokAccount) ? errorMessage = "Login accepted." : errorMessage = "Incorrect email or password."; // end of ternary statement (checks if email and password match)

  } else {

    errorMessage = "This account does not exist.";

  } // end of if statement (checks if account exists)


  if (htmlOrJS == "HTML") {

    alert(errorMessage);
    console.log(errorMessage);


    if (errorMessage == "Login accepted.") { runTrueProgram(userPassword) } // end of if statement (checks if login is accepted, then runs the true program with the current password)

  } else {

    console.log(errorMessage);
    return [errorMessage, userPassword];

  } // end of if statement (checks if user is using HTML or JS)
} // end of function (loginToAccount)





/* 
Summary:
@parms: {string} tikTokAccount - the account the user inputted
@return:{boolean} if the password exists or not
        {string} accountIndex - the index of the account
*/
function findAccountByUserName(tikTokAccount) {

  for (const account of linesArray) {

    if (account.split("|")[0] === tikTokAccount.split("|")[0]) {

      return [true, account];

    } // end of if statement (checks if account exists)
  } // end of for loop (checks if account exists)

  return [false, tikTokAccount];

} // end of function (findAccountByUserName)





/* MASTER FUNCTION
Summary: The true program (aka checking the password strength)
@parms: {string} userPassword - the password the user inputted
@return: none
*/
function runTrueProgram(userPassword) {

  const PASSWORDLEVELS = [
    { levelsName: 'Basic', levelsNum: 'Level 1 / 5', levelsColor: '#E24B4A', levelsBorder: '#E24B4A', levelsBG: '#FFF5F5' },
    { levelsName: 'Standard', levelsNum: 'Level 2 / 5', levelsColor: '#D85A30', levelsBorder: '#D85A30', levelsBG: '#FFF8F5' },
    { levelsName: 'Strong', levelsNum: 'Level 3 / 5', levelsColor: '#BA7517', levelsBorder: '#BA7517', levelsBG: '#FFFBF0' },
    { levelsName: 'Advanced', levelsNum: 'Level 4 / 5', levelsColor: '#639922', levelsBorder: '#639922', levelsBG: '#F4FAE8' },
    { levelsName: 'Elite', levelsNum: 'Level 5 / 5', levelsColor: '#3B6D11', levelsBorder: '#3B6D11', levelsBG: '#EAF3DE' },
  ];
  //const passwordInput = document.getElementById("pwInput");
  userPassword = document.getElementById("pwInput"); // Doesn't this fix the not using the password issue? If not, you can delete it again, but i just comented it out so it doesn't mess with the rest of the code - E
  const levelBox = document.getElementById("levelBox");
  const levelName = document.getElementById("levelName");
  const levelNum = document.getElementById("levelNum");
  const invalidMsg = document.getElementById("invalidMsg");





  [levelBox.style.borderColor, levelBox.style.background, levelName.style.LevelsColor, levelName.textContent, levelNum.textContent, invalidMsg.textContent] = resetReset(levelBox, levelName, levelNum, invalidMsg);





  function runRun(userPassword) {

    const daddyIssues = [];
    let lv1, lv2, lv3, lv4, lv5;
    let spaceCount = 0;
    let upperCount = 0;
    let lowerCount = 0;
    let specCount = 0;
    let maxRepeat = 1;
    let curRepeat = 1;
    let numCount = 0;
    let passwordLen, currentLvl, noSpaces, noRepeat, allFour, noSeq;



    if (!userPassword) {

      resetReset(levelBox, levelName, levelNum, invalidMsg);
      return;

    } // end of if statement (checks if password is empty)



    for (let i = 0; i < userPassword.length; i++) {

      const ch = userPassword[i];



      if (ch === " ") {

        spaceCount++;

      } else if ((ch >= "A") && (ch <= "Z")) {

        upperCount++;

      } else if ((ch >= "a") && (ch <= "z")) {

        lowerCount++;

      } else if ((ch >= "0") && (ch <= "9")) {

        numCount++;

      } else {

        specCount++;

      } // end of if statement (checks if character is uppercase, lowercase, number or special character)



      // repeated character detection
      if ((i > 0) && (ch === userPassword[i - 1])) {

        curRepeat++;



        if (curRepeat > maxRepeat) {

          maxRepeat = curRepeat;

        } // end of if statement (checks if current repeat is greater than max repeat)

      } else {

        curRepeat = 1;

      } // end of if statement (checks if character is repeated)
    } // end of for loop

    passwordLen = userPassword.length;
    noSpaces = (spaceCount === 0);
    noRepeat = (maxRepeat < 3);
    noSeq = (!hasSequential(userPassword));
    allFour = ((upperCount >= 4) && (lowerCount >= 4) && (numCount >= 4) && (specCount >= 4));

    invalidMsg.textContent = (!noSpaces) ? "Password must not contain spaces." : "";





    if (passwordLen < 8) {

      daddyIssues.push("• Must be at least 8 characters long");

    } // end of if statement (checks if password is too short)



    if (upperCount < 1) {

      daddyIssues.push("• Must contain at least 1 uppercase letter");

    } // end of if statement (checks if password has no uppercase letters)



    if (lowerCount < 1) {

      daddyIssues.push("• Must contain at least 1 lowercase letter");

    } // end of if statement (checks if password has no lowercase letters)



    if (numCount < 1) {

      daddyIssues.push("• Must contain at least 1 number");

    } // end of if statement (checks if password has no numbers)



    if (specCount < 1) {

      daddyIssues.push("• Must contain at least 1 special character");

    } // end of if statement (checks if password has no special characters)



    if (!noSpaces) {

      daddyIssues.push("• Cannot contain spaces");

    } // end of if statement (checks if password has spaces)



    if (daddyIssues.length > 0) {

      invalidMsg.innerHTML = ("<b>Password does not meet minimum requirements:</b><br><br>" + daddyIssues.join("<br>"));

    } else {

      invalidMsg.innerHTML = "";

    } // end of if statement (checks if password meets minimum requirements)



    // Strength levels
    lv1 = ((passwordLen >= 8) && noSpaces && (upperCount > 0) && (lowerCount > 0) && (numCount > 0) && (specCount > 0));
    lv2 = (lv1 && (passwordLen >= 12) && (numCount >= 2) && (specCount >= 2));
    lv3 = (lv2 && (passwordLen >= 16) && noRepeat && (numCount >= 3));
    lv4 = (lv3 && (passwordLen >= 20) && (upperCount >= 3) && (specCount >= 3));
    lv5 = (lv4 && (passwordLen >= 24) && noSeq && allFour);
    currentLvl = ((lv5) ? 5 : (lv4) ? 4 : (lv3) ? 3 : (lv2) ? 2 : (lv1) ? 1 : 0);



    if (currentLvl === 0) {

      levelBox.style.borderColor = "#e0e0e0";
      levelBox.style.background = "#fafafa";

      levelName.style.levelsColor = "#E24B4A";
      levelName.textContent = "Too Weak";

      levelNum.textContent = "";

    } else {

      const L = PASSWORDLEVELS[currentLvl - 1];



      levelBox.style.borderColor = L.levelsBorder;
      levelBox.style.background = L.levelsBG;

      levelName.style.color = L.levelsColor;
      levelName.textContent = L.levelsName;

      levelNum.style.color = L.levelsColor;
      levelNum.textContent = L.levelsNum;

    } // end of if statement (checks if password is too weak)
  } // end of function (runRun)





  document.getElementById("runBtn").onclick = function() {
    runRun(passwordInput.value); // then this would be userPassword.value, right? - E
  };



  // initialize display
  resetReset(levelBox, levelName, levelNum, invalidMsg);

} // end of function (runTrueProgram)// end of function (runTrueProgram)





/*
Summary: resets the password strength checker
@parms: none
@return: {string} levelBox.style.borderColor - the border color of the level box
         {string} levelBox.style.background - the background color of the level box
         {string} levelName.style.color - the color of the level name
         {string} levelName.textContent - the text content of the level name
         {string} levelNum.textContent - the text content of the level number
         {string} invalidMsg.textContent - the text content of the invalid message
*/
function resetReset(levelBox, levelName, levelNum, invalidMsg) {

  levelBox.style.borderColor = "#e0e0e0";
  levelBox.style.background = "#fafafa";

  levelName.style.color = "#ccc";
  levelName.textContent = "—";

  levelNum.textContent = "";

  invalidMsg.textContent = "";



  return [levelBox.style.borderColor, levelBox.style.background, levelName.style.color, levelName.textContent, levelNum.textContent, invalidMsg.textContent];

} // end of function (resetReset)





/*
Summary: checks if the password has sequential characters
@parms: {string} userPassword - the password the user inputted
@return:{boolean} if the password has sequential characters or not
*/
function hasSequential(userPassword) {

  for (let i = 0; i < userPassword.length - 2; i++) {

    const a = userPassword.charCodeAt(i);
    const b = userPassword.charCodeAt(i + 1);
    const c = userPassword.charCodeAt(i + 2);



    if ((b === (a + 1)) && (c === (a + 2))) {

      return true;

    } // end of if statement (checks if characters are sequential)



    if ((b === (a - 1)) && (c === (a - 2))) {

      return true;

    } // end of if statement (checks if characters are sequential)
  } // end of for loop

  return false;

} // end of function (hasSequential)





/* 
Summary: toggles between the visibility
@parms: {boolean} hiddenPassword - if the password is hidden or not
        {string} passwordInput - the password the user inputted
@return:{boolean} notHiddenPassword - if the password is hidden or not
*/
function toggleVis(hiddenPassword, passwordInput) {

  let notHiddenPassword = (!hiddenPassword);



  passwordInput.type = notHiddenPassword ? "password" : "text"; // same here, userPassword.type = notHiddenPassword ? "password" : "text"; - E

  return notHiddenPassword;

} // end of function (toggleVis)





/* 
Summary: toggles the visibility of the login pop up
@parms: none
@return: none
*/
function togglePopup() {

  const popup = document.getElementById("myPopup");



  if (popup.style.display === "none") {

    popup.style.display = "block";

  } else {

    popup.style.display = "none";

  } // end of if statement (checks if popup is visible)
} // end of function (togglePopup)





/* 
Summary: opens sign up pop up
@parms: none
@return: none
*/
function signUpPopup() {

  const loginPopup = document.getElementById("myPopup");
  const signUpDiv = document.getElementById("signingPopup"); // ← renamed



  loginPopup.style.display = "none";
  signUpDiv.style.display = "block"; // ← updated reference

} // end of function (signUpPopup)





/* 
Summary: closes sign up pop up
@parms: none
@return: none
*/
function closeSignUp() {

  const signUpPopup = document.getElementById("signingPopup");



  signUpPopup.style.display = "none";

}; // end of function (closeSignUp)





/* 
Summary: outputs thank you message
@parms: none
@return: none
*/
function thankYou() {

  console.log("%c" + "========================================================================================================================================================\n" +
    "%c" + "========================================================================================================================================================",
    "color: #2af0ea;", "color: #fe2858;");
  console.log("Thank you for using the TikTok Password Validator!");

} // end of function (thankYou)





/* 	
Summary: This Function stores the content of an entire file as a string inside of an array, each array index corresponding to a full-line within the file (AKA: Ends with Carriage Return /n) 
@parms: 	None -- Uses Global Variable linesArray of type Array, should be passed in as a parameter 
@return: 	None -- Because of Global, no return is needed
*/
/*function readFile() {

  try {



    fetch("userAccountInfo.txt")					// Sends a Request to get the file. It returns a Response (Which is an object, not the actual text yet). 




      .then(response => {  // Take the Object (from the fetchResponse) and extract the text content from it. (AKA: The actual text)

        if (!response.ok) {

          return null; // stop chain 

        } // end of if statement (checks if response is ok)

        return response.text(); // Take the Object (from the fetchResponse) and extract the text content from it. 

      }) // end of than statement (checks if response is ok)



      .then(text => {								      // Take the text -- Convert the entire file's content into one string called text 



        if (!text) { return }; // end of if statement (equivalent "early return")

        linesArray = text.split(/\r?\n/);	// Turn the very long string into an array. Split the string into array elements, each line is 1 element in the array 

        console.log("Loaded:", linesArray);

      }); // end of then statement (checks if response is ok)
    // FYI: "then" just means wait until the (process) step is finished before continuing on to the next 
  } catch {

    console.log("File not found or could not be loaded");
    return null;

  } // end of try-catch statement (checks if file is found or not)
} // END of Function readFile() */
function loadFile(file) {

  let file2Read = new FileReader();				// Creates the “reader tool” object to be used to read the file
                        // FileReader is a built-in JavaScript tool used to: (1) open files, (2) read file contents, (3) convert the file data into usable text


  file2Read.onload = function () {

    linesArray = file2Read.result.split(/\r?\n/);// file2Read.result → contains the entire file as one long string
    
    console.log("Loaded:", linesArray);			// The Regex .split → Take the text content from the file and splits it into separate lines, Each line becomes one element in the array, \r?\n handles line breaks from different operating systems

  };											// FYI: The Console is Used to verify action is completed / for debuggin purposes


  file2Read.readAsText(file);					// Actually does the "Reading" of the file as plain text. readAsText() is the command that will run after the file is properly loaded

} // END of loadFile




document.getElementById("fileLoader").addEventListener("change", function (event) {
  
  const file = event.target.files[0];


  
  if (!file) {
    
    console.log("No file selected");
    return;
    
  }

  loadFile(file);
  
});





/* 	Summary: The purpose of this function is to collect a user's info (account login/passwprd) and add it to an existing array 
@parms: 	None -- Uses Global Variable linesArray of type Array, should be passed in as a parameter 
@return: 	None -- Becuase of Global, no return is needed 
*/
function addEntry(newEntryValue) {


  if (!newEntryValue) { return; } // If the user did not enter anything, stop the function

  linesArray.push(newEntryValue);

  console.log("Updated:", linesArray);

} // END of Function addEntry() 





/* 	Summary: This function takes the array data, turns it into a text file in memory, creates a hidden download link, and automatically downloads the new file. 
@parms: 	None -- Uses Global Variable linesArray of type Array, should be passed in as a parameter 
@return: 	None -- Becuase of Global, no return is needed 
*/
/*function saveFile() {
                                                  // A Blob (Data Type) is a temporary file object. Blob stands for: Binary Large Object
  var userAccounts = new Blob([linesArray.join("\n")], { type: "text/plain;charset=utf-8" });		// A Blob acts like a file stored temporarily in memory. It can hold text, images, or other file data

  saveAs(userAccounts, "userAccountInfo.txt");													  	// savAs() triggers the actual Save (or Download) of a file to the user's computer. Converts the virtual Blob into an actual .txt file
                                                  // FYI: FileSaver.js library, must be imported, not built into JavaScript itself.
} // END of saveFile*/

function saveFile() { 

  const blobObject = new Blob([linesArray.join("\n")], { type: "text/plain" }); // Create a Blob object (a file-like object in memory) // Turn the array into one long string again using line breaks between elements. For Example: ["Bob", "Alice", "Charlie"] becomes: "Bob\nAlice\nCharlie" 
  const AnchorLink = document.createElement("a"); // Create a temporary <a> (anchor/link) element in JavaScript. This link will be used to trigger the file download 



  AnchorLink.href = URL.createObjectURL(blobObject); // Create a temporary URL that points to the Blob object (our file in memory). Then assign that URL to the link 

  AnchorLink.download = "userAccountInfo.txt"; // New file download. Set the filename that the downloaded file should have 

  AnchorLink.click(); 											// Automatically "click" the link using JavaScript. This triggers the browser download 

} //END of Funciton saveFile() 





/* 
Summary: hides sign up pop up and shows login pop up
@parms: none
@return: none
*/
window.backToLogin = function() {

  document.getElementById("signingPopup").style.display = "none";
  document.getElementById("myPopup").style.display = "block";

}; // end of function (backToLogin)





/* 
Summary: closes log in pop up
@parms: none
@return: none
*/
window.closeLogin = function() {

  document.getElementById("myPopup").style.display = "none";

}; // end of function (closeLogin)





/* 
Summary: closes sing up pop up
@parms: none
@return: none
*/
window.closeSignUp = function() {

  document.getElementById("signingPopup").style.display = "none";

}; // end of function (closeSignUp)




document.addEventListener("DOMContentLoaded", function() {



  runTrueProgram("");



});





// Beginning of Program





// Global Variable:
let linesArray = [];





linesArray[0] = "AdminAccount1!|AdminAccount1!@gmail.com|AdminAccount1!";
saveFile();

// Start of Main





runProgram();






// End of Main





// End of Program





/*
NOTES:

TEST CODE:
line 360-tiktokAccount not defined
line 1190-storage not clear/displaying whats in it.
line null-does not show logging in on console/reiterating anything when logging in
line 975-login dosen't work through html when account is made through js
line 919-login through html shows: 'The username you tried is: null ,the email you tried is: undefined and the password you tried is: []'



Mr. V's notes to our Assns. (Checklist) ✅
Most Common:

✅ Vars declared on top of block scope.
✅ Move brackets (around ALL logical operators)
✅ // “End of XXX" Comments on every "}"
- Instructions : Heads up + Info needed, More detailed explanation ("Follow prompts" )
✅ White space! (When?:)
  ✅ 5 → Large blocks (ex. functions, bigger #3).
  ✅ 3 → Loops or any smaller "{…}" (ex for, if, do, while, switch, var declaration
  ✅ 1 →When subject changes (ex. Switch cases, else)
✅ No "End of File Comments go here:" Very Important!
  ✅ "Notes: In Code:" instead
✅ Check that thank you" message exists...
- Reiterate ALL user choices.
⁠
Very Important:

✅ All functions need above comment: (Summary: @params: @return)
  ✅ both @s have inner format: ({Data Type's Var - used for?)
✅ Program Element list: (concept/syntax--description/application)
✅ Var names = 2-3 words, never 1!
- Explain all defaulted choices to user
✅ Program Summary (not to be confused w/ Summary)*
✅ "Beginning/End of program" comment
✅ "Beginning End of main" Comment
✅ Never include the UI-UX in the main. 
✅ Every switch needs default.
✅ If it doesn't do anything, Remove It !!!

Others:

✅ Order = Comments, Functions, Global Vars, DOM, Main, Comments
✅ No JS in the HTML, nor in another file!
✅ Code comments always go above (unless it was on the end of the }")
✅ Never de Switch (true)..."
✅ Never have empty "else {...}".
- Decorate/break up console using lines (ex. =,~,*, +,-, etc.)
✅ Move all commented code to the bottom
- HTML: (+CSS):————
- - Header, footer, main, 2 sections, banner
- - Not done if "undefined" is an output
- - Or if error is thrown from a button.

Explications:
*Program Summary = What it's supposed to do, Summary = What it does.



Check site:
https://www.google.com/search?q=how+to+make+the+best+password+mathematically&rlz=1C1VDKB_enCA1150CA1150&oq=how+to+make+the+best+password+mathe&gs_lcrp=EgZjaHJvbWUqBwgBECEYoAEyBggAEEUYOTIHCAEQIRigATIHCAIQIRigAdIBCDc3OTZqMGo3qAIAsAIA&sourceid=chrome&ie=UTF-8



Traversal Ideas:
1. for loop
2. forEach
3. for of
4. for in
5. while loop
6. do while loop
7. switch statement
8. if statement w/ label





CODE:

/*(async () => {
  const videos = [
    "https://www.tiktok.com/@xoxo.gayush/video/7557579328930762015?is_from_webapp=1&sender_device=pc&web_id=7605821410913273351",
    "https://www.tiktok.com/@shigcodes/video/7350590081926810886?is_from_webapp=1&sender_device=pc&web_id=7605821410913273351",
    "https://www.tiktok.com/@eptzn/video/7551381421852773650?is_from_webapp=1&sender_device=pc&web_id=7605821410913273351",
    "https://www.tiktok.com/@pikacodes/video/7289915246477692166?is_from_webapp=1&sender_device=pc&web_id=7605821410913273351",
    "https://www.tiktok.com/@codeican/video/7570435426507328790?is_from_webapp=1&sender_device=pc&web_id=7605821410913273351",
    "https://www.tiktok.com/@ewiedotcom/video/7482939528278330670?is_from_webapp=1&sender_device=pc&web_id=7605821410913273351",
    "https://www.tiktok.com/@sujar.tech/video/7529331289791401229?is_from_webapp=1&sender_device=pc&web_id=7605821410913273351",
    "https://www.tiktok.com/@ih8chz/video/7618391320582819093?is_from_webapp=1&sender_device=pc&web_id=7605821410913273351",
    "https://www.tiktok.com/@lensofjason/video/7557852330444475662?is_from_webapp=1&sender_device=pc&web_id=7605821410913273351",
    "https://www.tiktok.com/@arnurartykbay/video/7597158487860186379?is_from_webapp=1&sender_device=pc&web_id=7605821410913273351",
  ];

  const feed = document.getElementById("feed");

  function buildFeed() {
    videos.forEach((url, i) => {
      const slide = document.createElement("div");
      slide.className = "slide";
      slide.dataset.index = i;
      slide.innerHTML = `
        <div class="embed-area" id="embed-${i}">
          <div class="spinner"></div>
        </div>`;
      feed.appendChild(slide);
    });
  }

  async function loadEmbed(index) {
    const embedArea = document.getElementById(`embed-${index}`);
    if (embedArea.dataset.loaded) return;
    embedArea.dataset.loaded = "true";

    try {
      const url = videos[index];
      const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent("https://www.tiktok.com/oembed?url=" + encodeURIComponent(url))}`;
      const res = await fetch(proxyUrl);
      if (!res.ok) throw new Error();
      const json = await res.json();
      const data = JSON.parse(json.contents);

      embedArea.innerHTML = data.html;

      const script = document.createElement("script");
      script.src = "https://www.tiktok.com/embed.js";
      script.async = true;
      document.body.appendChild(script);
    } catch {
      embedArea.innerHTML = `<p class="error-text">Couldn't load video</p>`;
    }
  }

  function setupObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const i = parseInt(entry.target.dataset.index);
          loadEmbed(i);
          if (i + 1 < videos.length) loadEmbed(i + 1);
        }
      });
    }, { threshold: 0.6 });

    document.querySelectorAll(".slide").forEach(s => observer.observe(s));
  }

  buildFeed();
  setupObserver();
  loadEmbed(0);
})();// end of IIFE (loads the TikTok videos)



//const tikTokAccount = ["userName", "userEmail", "userPassword"];
const adminAccount = ["admin", "admin@gmail.com", "SomethingEasyToRemember2468!"];
const localStoragedAccounts = [];

localStorage.setItem("user0", JSON.stringify(adminAccount)); // JSON = JavaScript Object Notation (makes it so that the array is stored as a string bc LocalStrage only stores strings)

localStoragedAccounts = JSON.parse(localStorage.getItem("user0")); // (converts the string back to an array)

console.log(localStoragedAccounts[0]);



let userName = (prompt("Please enter your username: "));



if (localStorage.getItem("user1") === null) {

  localStorage.setItem("user1", userName);

} // end of if statement (checks if user1 is null)


let userName = (prompt("Please enter your username: "));
//runProgram();
if (localStorage.getItem("user1") === null) {
  localStorage.setItem("user1", userName);
}
window.onload = console.log(localStorage.getItem("user1"));

setItem(key, value)
getItem(key)
removeItem(key)
clear()

"getItem(value)":
  function getKeyByValue(searchValue) {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      const value = localStorage.getItem(key);

      if (value === searchValue) {
        return key; // Found the key associated with the value
      }
    }
    return null; // Value not found
  }



  /*
  if (((userNameKey == userPasswordKey) && (JSON.parse(localStorage.getItem(userNameKey))[1] == userEmail)) && (userNameKey !== null)) {

    errorMessage = "Login accepted.";

    runTrueProgram();

  } else {

    errorMessage = ((userNameKey == null) || (userEmailKey == null)) ? "Login denied." : "This account does not exist.";

  } // end of if statement (checks if name, email and password match

  console.log("The username you tried is:", userName, ", the email you tried is:", userEmail, "and the password you tried is:", userPassword);



  return errorMessage;
*/