class Clerks {
    public skills:string 
    public name:string

    constructor(skills:string, name:string){
        this.skills = skills
        this.name = name
    }
}

const user: Clerks = new Clerks('React', 'Lugo')
console.log(user.skills)