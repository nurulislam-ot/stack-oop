class UserProfile {
  firstName: string
  lastName: string
  email: string

  constructor(firstName: string, lastName: string, email: string) {
    this.firstName = firstName
    this.lastName = lastName
    this.email = email
  }

  get fullName() {
    return `${this.firstName} ${this.lastName}`
  }

  set fullName(name: string) {
    this.firstName = name.split(" ")[0]
    this.lastName = name.split(" ")[1]
  }
}

const user1 = new UserProfile("John", "Doe", "john.doe@example.com")
const user2 = new UserProfile("Jane", "Doe", "jane.doe@example.com")
console.log(user1.fullName)
user1.fullName = "Nur Alarm"
console.log(user1)
