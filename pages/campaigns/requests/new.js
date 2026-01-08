import React, {Component} from "react";
import {Form, Button, Message, Input, Icon, Grid} from 'semantic-ui-react';
import Campaign from '../../../ethereum/campaign';
import web3 from '../../../ethereum/web3';
import {Link, Router} from '../../../routes';
import Layout from '../../../components/Layout';


class RequestNew extends Component{
    state={
        value:'',
        description:'',
        recipient:'',
        loading:false,
        errorMessage:''
    };

    static async getInitialProps(props){
        const {address} =props.query;
        return {address};
    }

    onSubmit=async(event) =>{
        event.preventDefault();

        const campaign=Campaign(this.props.address);

        const {description, value, recipient}=this.state;

        this.setState({loading:true, errorMessage:''});

        try{
            const accounts=await web3.eth.getAccounts();
            await campaign.methods
            .createRequest(
                description,
                value,
                recipient
            )
            .send({from:accounts[0]});

            Router.pushRoute(`/campaigns/${this.props.address}/requests`);
        }
        catch(err){
            this.setState({errorMessage:err.message});
        }

        this.setState({loading:false});
    }

    
    render() {
  return (
    <Layout>
      <div style={{ marginTop: '20px' }}>
        <Link route={`/campaigns/${this.props.address}/requests`}>
          <a style={{ color: '#00d2ff', display: 'flex', alignItems: 'center' }}>
            <Icon name="arrow left" /> Back to Requests 
          </a>
        </Link>

        <Grid centered style={{ marginTop: '30px' }}>
          <Grid.Column width={10}>
            <div style={{ 
              background: 'rgba(15, 15, 15, 0.9)', 
              padding: '40px', 
              borderRadius: '20px',
              border: '1px solid rgba(0, 210, 255, 0.3)',
              boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
            }}>
              <h2 style={{ color: '#fff', textAlign: 'center', marginBottom: '30px', fontWeight: '300' }}>
                <Icon name="send" style={{ color: '#00d2ff' }} /> CREATE SPENDING REQUEST
              </h2>

              <Form onSubmit={this.onSubmit} error={!!this.state.errorMessage} inverted>
                <Form.Field>
                  <label style={{ color: '#00d2ff', fontSize: '1.1rem' }}>Purpose of Request</label>
                  <Input
                    placeholder="e.g. Buy office supplies"
                    value={this.state.description}
                    onChange={event => this.setState({ description: event.target.value })}
                  />
                </Form.Field>

                <Form.Field>
                  <label style={{ color: '#00d2ff', fontSize: '1.1rem' }}>Amount Needed (Wei)</label>
                  <Input
                    label="wei"
                    labelPosition="right"
                    placeholder="e.g. 500"
                    value={this.state.value}
                    onChange={event => this.setState({ value: event.target.value })}
                  />
                </Form.Field>

                <Form.Field>
                  <label style={{ color: '#00d2ff', fontSize: '1.1rem' }}>Recipient Wallet Address</label>
                  <Input
                    placeholder="0x..."
                    value={this.state.recipient}
                    onChange={event => this.setState({ recipient: event.target.value })}
                  />
                </Form.Field>

                <Message error header="Oops!" content={this.state.errorMessage} />

                <div style={{ textAlign: 'center', marginTop: '30px' }}>
                  <Button 
                    primary 
                    size="huge"
                    loading={this.state.loading}
                    style={{ 
                      background: 'linear-gradient(45deg, #00d2ff, #3a7bd5)',
                      padding: '15px 60px',
                      borderRadius: '12px'
                    }}
                  >
                    Create Request
                  </Button>
                </div>
              </Form>
            </div>
          </Grid.Column>
        </Grid>
      </div>
    </Layout>
  );
}
}

export default RequestNew;