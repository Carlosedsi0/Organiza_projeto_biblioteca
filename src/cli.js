import{readFile,writeFile} from "node:fs/promises";

;

async function listraLivros() {
const dados= await readFile("src/livros.json", "utf8");
//console.log(dados);

const livros=JSON.parse(dados);
console.log(livros);
}


const comando=process.argv[2];
if(comando === "listar"){
    listraLivros();
}else if(comando==="adcionar"){
    adcionarLivros();
}else{
    console.log( "Comando inválido. Use listar ou adicionar." );
}
const titulo= process.argv[3];
const autor= process.argv[4];
const ano= Number(process.argv[5]);
const novoLivro={
    titulo: titulo,
    autor: autor,
    ano: ano,
}
 async function adcionarLivros() {
     const dados=await readFile("src/livros.json",  "utf-8");
     const livros= JSON.parse(dados);
     livros.push(novoLivro);
     await writeFile(
        "src/livros.json",
        JSON.stringify(livros,null,2)
     );
 }