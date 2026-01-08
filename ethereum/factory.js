import web3 from './web3';
import CampaignFactory from './build/CampaignFactory.json';

const instance=new web3.eth.Contract(
    JSON.parse(CampaignFactory.interface),
    '0x22d22B6754c76d94f18069ff24c9b06999944632'
);

export default instance;