const { remote } = require('webdriverio');

async function runTest() {
    const configuracao = {
        hostname: 'hub-cloud.browserstack.com',
        port: 443,
        protocol: 'https',
        path: '/wd/hub',
        capabilities: {
            'bstack:options': {
                userName: process.env.BROWSERSTACK_USERNAME,
                accessKey: process.env.BROWSERSTACK_ACCESS_KEY,
                projectName: 'EBAC Exercicio M30',
                buildName: 'Testes Mobile CI',
                sessionName: 'Execucao de Teste Simples',
                osVersion: '11.0',
                deviceName: 'Samsung Galaxy S21',
            },
            // Abaixo, estamos usando o App de exemplo do próprio BrowserStack
            'appium:app': 'bs://sample.app', 
            'platformName': 'android'
        }
    };

    console.log('Iniciando conexao com o BrowserStack...');
    const driver = await remote(configuracao);
    
    console.log('App aberto com sucesso na nuvem!');
    console.log('Aguardando 5 segundos para gravar no video...');
    await driver.pause(5000); 
    
    console.log('Fechando o aplicativo e encerrando o teste...');
    await driver.deleteSession();
    console.log('Teste finalizado!');
}

runTest().catch(console.error);