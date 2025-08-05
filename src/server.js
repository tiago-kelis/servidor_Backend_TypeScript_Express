import { app } from "./app.js";
const porta = process.env.PORT || 3000;
const server = app.listen(porta, () => console.log(`Servidor rodando ${porta}`));
process.on("SIGINT", () => {
    server.close();
    console.log("servidor encerrado");
});
//# sourceMappingURL=server.js.map