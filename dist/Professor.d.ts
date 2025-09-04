import Pessoa from "./Pessoa.js";
declare class Professor extends Pessoa {
    private numIdProfessor;
    constructor(_nome: string, _cpf: number, _email: string, _numIdProfessor: number);
    getNumIdProfessor(): number;
    setIdNumProfessor(_numIdProfessor: number): void;
    darAula(): void;
}
export default Professor;
//# sourceMappingURL=Professor.d.ts.map