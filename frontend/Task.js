export default class Task {
    constructor(name, description, status = "Pending") {
        this.name = name;
        this.description = description;
        this.status = status;
    }
}