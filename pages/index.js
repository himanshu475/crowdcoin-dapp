import React, { Component } from "react";
import { Card, Message, Button, Icon, Grid } from "semantic-ui-react";
import factory from "../ethereum/factory";
import Layout from "../components/Layout";
import { Link } from '../routes';

class CampaignIndex extends Component {
  static async getInitialProps() {
    const campaigns = await factory.methods.getDeployedCampaigns().call();
    return { campaigns };
  }

  renderMetaMaskWarning() {
  // Check if we are in the browser and if MetaMask is missing
  if (typeof window !== "undefined" && typeof window.ethereum === "undefined") {
    return (
      <Message warning icon style={{ background: 'rgba(255, 165, 0, 0.1)', border: '1px solid orange', marginBottom: '20px' }}>
        <Icon name='warning sign' color='orange' />
        <Message.Content>
          <Message.Header style={{ color: '#2a2020ff' }}>MetaMask Required</Message.Header>
          <p style={{ color: '#524949ff' }}>
            To create campaigns or contribute, you must have the MetaMask extension installed.
          </p>
          <a href="https://metamask.io/download/" target="_blank" rel="noreferrer">
            <Button color="orange" size="tiny">Install MetaMask</Button>
          </a>
        </Message.Content>
      </Message>
    );
  }
  return null;
}

  renderHero() {
    return (
      <div style={{ 
        padding: '60px 20px', 
        textAlign: 'center', 
        background: 'linear-gradient(45deg, #1a1a1a, #2a2a2a)', 
        borderRadius: '20px',
        marginBottom: '40px',
        border: '1px solid rgba(0, 210, 255, 0.2)',
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
      }}>
        <h1 style={{ color: '#00d2ff', fontSize: '3rem', fontWeight: 'bold' }}>
          CrowdCoin: Trustless Crowdfunding
        </h1>
        <p style={{ color: '#ccc', fontSize: '1.2rem', maxWidth: '700px', margin: '20px auto' }}>
          Protect your contributions with Ethereum Smart Contracts. 
          Funds are only released to managers when a majority of backers approve the spending request.
        </p>
        <Icon name="shield alternate" size="huge" style={{ color: '#00d2ff', marginTop: '10px' }} />
      </div>
    );
  }

  renderCampaigns() {
    const items = this.props.campaigns.map((address) => {
      return {
        header: (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#00d2ff', fontFamily: 'monospace' }}>
              {address.substring(0, 10)}...
            </span>
            <div style={{ padding: '4px 10px', background: 'rgba(0, 210, 255, 0.1)', borderRadius: '20px', fontSize: '0.6rem', color: '#00d2ff', border: '1px solid #00d2ff' }}>
              ● ACTIVE
            </div>
          </div>
        ),
        description: (
          <div style={{ marginTop: '15px' }}>
            <Link route={`/campaigns/${address}`}>
              <a style={{ color: '#00d2ff', fontWeight: 'bold', display: 'flex', alignItems: 'center' }}>
                VIEW CAMPAIGN <Icon name="arrow right" style={{ marginLeft: '5px' }} />
              </a>
            </Link>
          </div>
        ),
        fluid: true,
        style: {
          background: 'rgba(15, 15, 15, 0.8)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(0, 210, 255, 0.2)',
          borderRadius: '16px',
          marginBottom: '20px'
        }
      };
    });

    // itemsPerRow={2} makes cards smaller and more organized
    return <Card.Group itemsPerRow={2} stackable items={items} />;
  }

  render() {
    return (
      <Layout>
        {this.renderHero()}
        {this.renderMetaMaskWarning()}
        
        <Grid>
          <Grid.Row>
            <Grid.Column width={12}>
              <h3 style={{ color: '#fff', marginBottom: '20px' }}>Open Campaigns</h3>
              {this.renderCampaigns()}
            </Grid.Column>

            <Grid.Column width={4}>
              <div style={{ padding: '20px', background: 'rgba(255,255,255,0.05)', borderRadius: '15px', border: '1px dashed #00d2ff' }}>
                <h4 style={{ color: '#070707ff' }}>Got a Great Idea?</h4>
                <p style={{ color: '#aaa', fontSize: '0.9rem' }}>Create your own campaign and start raising funds securely.</p>
                <Link route="/campaigns/new">
                  <a>
                    <Button
                      content="Create Campaign"
                      icon="add circle"
                      primary
                      fluid
                      style={{ borderRadius: '10px', background: '#00d2ff' }}
                    />
                  </a>
                </Link>
              </div>
            </Grid.Column>
          </Grid.Row>
        </Grid>
      </Layout>
    );
  }
}

export default CampaignIndex;