class UserProfile2 {
  private _name: string
  public email: string

  constructor(name: string, email: string) {
    this._name = name
    this.email = email
  }

  get name() {
    return this._name.toUpperCase()
  }

  set name(name: string) {
    this._name = name
  }
}

const userprofile1 = new UserProfile2("John Doe", "john.doe@email.com")


userprofile1.name = "Nur Alarm"
console.log(userprofile1.name)
