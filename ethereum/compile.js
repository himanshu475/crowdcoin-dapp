const path=require('path');
const solc=require('solc');
const fs=require('fs-extra');

const buildPath=path.resolve(__dirname, 'build');

fs.removeSync(buildPath);

const campaignPath=path.resolve(__dirname, 'contracts', 'Campaign.sol');
const source=fs.readFileSync(campaignPath, 'utf-8');
const output=solc.compile(source, 1).contracts;


fs.ensureDirSync(buildPath);

console.log('Contracts found:', Object.keys(output));

for (let contracts in output){
    const name = contracts.replace(':', '');
    fs.outputJSONSync(
        path.resolve(buildPath, name+'.json'),
        output[contracts]
        
    );
}