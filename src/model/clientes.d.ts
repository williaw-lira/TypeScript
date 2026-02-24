declare const _default: {
    cliente: (nome: string, email: string, contato: number) => void;
    createCliente: (nome: string, email: string, contato: number) => Promise<import("sequelize").Model<any, any> | undefined>;
    getClientes: () => Promise<import("sequelize").Model<any, any>[] | undefined>;
    updateCliente: (id: number, nome: string, email: string, contato: number) => Promise<void>;
    deleteCliente: (id: number) => Promise<void>;
    listaClientes: () => Promise<import("sequelize").Model<any, any>[] | undefined>;
    listaNomesClientes: (nome: string) => Promise<import("sequelize").Model<any, any>[] | undefined>;
    listaEmailsClientes: (email: string) => Promise<import("sequelize").Model<any, any>[] | undefined>;
    listaContatosClientes: (contato: number) => Promise<import("sequelize").Model<any, any>[] | undefined>;
};

export default _default;
