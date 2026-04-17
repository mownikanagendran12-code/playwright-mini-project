//get the user details testdata from the json and parse the json
const userDetails = JSON.parse(JSON.stringify(require('../testData/registerUserDetails.json')))

class User {

    //create variables
    constructor() {
            this.firstName = "",
            this.lastName = "",
            this.email = "",
            this.phone = "",
            this.gender = "",
            this.occupation = "",
            this.password = ""
        }


// set the user details
    setUser() {
        
            this.firstName =  userDetails.firstName,
            this.lastName = userDetails.lastName,
            this.email = userDetails.email,
            this.phone = userDetails.phone,
            this.gender = userDetails.gender,
            this.occupation = userDetails.occupation,
            this.password = userDetails.password
        
    }

}
module.exports = User;