import Web3 from "web3";

 

 
let web3;

if(typeof window!=="undefined" && typeof window.ethereum!=="undefined"){

     
    window.ethereum.request({ method: "eth_requestAccounts" });
 
    web3 = new Web3(window.ethereum);
}
else{
    const provider=new Web3.providers.HttpProvider(
        "https://sepolia.infura.io/v3/74dfe1e3de534ba39f2a5152882fb241"
    );
    web3=new Web3(provider);
}

export default web3;

