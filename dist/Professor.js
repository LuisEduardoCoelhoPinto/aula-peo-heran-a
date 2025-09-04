import Pessoa from "./Pessoa.js";
class Professor extends Pessoa {
    numIdProfessor;
    constructor(_nome, _cpf, _email, _numIdProfessor) {
        super(_nome, _cpf, _email);
        this.numIdProfessor = _numIdProfessor;
    }
    getNumIdProfessor() {
        return this.numIdProfessor;
    }
    setIdNumProfessor(_numIdProfessor) {
        this.numIdProfessor = _numIdProfessor;
    }
    darAula() {
        console.log(`O professor ${this.getNome()} está ministrando aula.`);
    }
}
export default Professor;
//# sourceMappingURL=Professor.js.map