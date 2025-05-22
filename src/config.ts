// Definizione dell'interfaccia per la configurazione
interface Config {
    host: string;
    version: string;
  }
  
// Istanza dell'oggetto di configurazione
export const config: Config = {
    host: 'http://localhost:8080/',
    version: 'v1/'
  };