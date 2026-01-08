import React, { Component } from "react";
import { Form, Button, Input, Message, Icon } from "semantic-ui-react";
import Layout from "../../components/Layout";
import factory from "../../ethereum/factory";
import web3 from "../../ethereum/web3";
import {Router} from '../../routes';

class CampaignNew extends Component {
  state = {
    minimumContribution: "",
    errorMessage: "",
    loading: false
  };

  onSubmit = async (event) => {
    event.preventDefault();

    this.setState({ loading: true, errorMessage: "" });

    try {
      const accounts = await web3.eth.getAccounts();
      await factory.methods
        .createCampaign(this.state.minimumContribution)
        .send({
          from: accounts[0]
        });

      // Redirect user back to index page after success

      Router.pushRoute('/');


    } catch (err) {
      this.setState({ errorMessage: err.message });
    }

    this.setState({ loading: false });
  };

  render() {
    return (
      <Layout>
        <div style={{ padding: "40px 0" }}>
          <h2 style={{ color: "#141111ff", marginBottom: "20px" }}>
            <Icon name="rocket" style={{ color: "#00d2ff" }} />
            Launch a New Campaign
          </h2>

          <Form onSubmit={this.onSubmit} error={!!this.state.errorMessage} style={{ maxWidth: '500px' }}>
            <Form.Field>
              <label style={{ color: "#aaa" }}>Minimum Contribution</label>
              <Input
                label="wei"
                labelPosition="right"
                placeholder="100"
                value={this.state.minimumContribution}
                onChange={(event) =>
                  this.setState({ minimumContribution: event.target.value })
                }
                style={{ 
                    background: 'rgba(255, 255, 255, 0.05)', 
                    borderRadius: '8px' 
                }}
              />
            </Form.Field>

            <Message 
                error 
                header="Oops!" 
                content={this.state.errorMessage} 
                style={{ borderRadius: '12px' }}
            />
            
            <Button 
                loading={this.state.loading}
                primary 
                type="submit"
                style={{ background: '#00d2ff', borderRadius: '10px', marginTop: '10px' }}
            >
              Create!
            </Button>
          </Form>
        </div>
      </Layout>
    );
  }
}

export default CampaignNew;