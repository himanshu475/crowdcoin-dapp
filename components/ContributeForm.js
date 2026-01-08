import React, {Component} from 'react';
import {Form, Input, Button, Message, Icon} from 'semantic-ui-react';
import web3 from '../ethereum/web3';
import Campaign from '../ethereum/campaign';
import { Router } from '../routes';

class ContributeForm extends Component{
    state={
        value:'',
        errorMessage:'',
        loading:false
    };

    onSubmit=async(event)=>{
        event.preventDefault();

        const campaign=Campaign(this.props.address);

        this.setState({loading:true, errorMessage:''});

        try{
            const accounts=await web3.eth.getAccounts();
            await campaign.methods.contribute().send({
                from:accounts[0],
                value:this.state.value
            });
            Router.replaceRoute(`/campaigns/${this.props.address}`);

        }
        catch(err){
            this.setState({errorMessage:err.message});
        }

        this.setState({loading:false, value:''});
    };

    render(){
        // If the user hasn't logged into MetaMask or doesn't have it
  if (typeof window !== "undefined" && typeof window.ethereum === "undefined") {
    return (
      <Message warning style={{ background: 'rgba(255, 165, 0, 0.1)', border: '1px solid orange' }}>
        <Message.Header>MetaMask Required</Message.Header>
        <p style={{ color: '#fff' }}>
          To contribute to this campaign, you need to install the MetaMask browser extension.
        </p>
        <a href="https://metamask.io/download/" target="_blank" rel="noreferrer">
          <Button color="orange" fluid>
            <Icon name="download" /> Install MetaMask
          </Button>
        </a>
      </Message>
    );
  }
        return(
            <Form onSubmit={this.onSubmit} error={!!this.state.errorMessage}>
        <Form.Field>
          <label style={{ color: '#fff', textAlign: 'left' }}>Amount to Contribute</label>
          <Input
            fluid
            value={this.state.value}
            onChange={event => this.setState({ value: event.target.value })}
            label="wei"
            labelPosition="right"
            placeholder="e.g. 100"
          />
        </Form.Field>

        <Message error header="Oops!" content={this.state.errorMessage} />
        
        <Button 
          primary 
          loading={this.state.loading}
          style={{ 
            marginTop: '10px', 
            width: '100%', 
            background: 'linear-gradient(45deg, #00d2ff, #3a7bd5)' 
          }}
        >
          Contribute!
        </Button>
      </Form>
        );
    }
}

export default ContributeForm;