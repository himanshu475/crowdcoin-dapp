import React, { Component } from "react";
import { Card, Grid, Button, Icon } from "semantic-ui-react";
import Layout from "../../components/Layout";
import Campaign from "../../ethereum/campaign";
import web3 from "../../ethereum/web3";
import { Link } from "../../routes";
import ContributeForm from "../../components/ContributeForm";

class CampaignShow extends Component {
  static async getInitialProps(props) {
    const campaign = Campaign(props.query.address);
    const summary = await campaign.methods.getSummary().call();

    return {
      address: props.query.address,
      minimumContribution: summary[0].toString(),
      balance: summary[1].toString(),
      requestsCount: summary[2].toString(),
      approversCount: summary[3].toString(),
      manager: summary[4],
    };
  }

  renderCards() {
    const {
      balance,
      manager,
      minimumContribution,
      requestsCount,
      approversCount,
    } = this.props;

    // The "Clear Text" Glass Style
    const cardStyle = {
      background: "rgba(15, 15, 15, 0.85)", // Darker base for high contrast
      backdropFilter: "blur(12px)",
      border: "1px solid rgba(0, 210, 255, 0.3)",
      borderRadius: "16px",
      boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
      padding: "15px",
      minHeight: "180px",
    };

    const items = [
      {
        header: (
          <div
            style={{
              color: "#00d2ff",
              fontSize: "1.1rem",
              wordBreak: "break-all",
            }}
          >
            {manager}
          </div>
        ),
        meta: (
          <div
            style={{ color: "#00d2ff", fontWeight: "bold", marginTop: "5px" }}
          >
            Manager Address
          </div>
        ),
        description: (
          <div style={{ color: "#fff", opacity: 0.9, marginTop: "10px" }}>
            The creator of this campaign who can propose spending requests.
          </div>
        ),
        style: cardStyle,
      },
      {
        header: (
          <div style={{ color: "#fff", fontSize: "1.8rem" }}>
            {minimumContribution}
          </div>
        ),
        meta: (
          <div style={{ color: "#00d2ff", fontWeight: "bold" }}>
            Minimum Contribution (Wei)
          </div>
        ),
        description: (
          <div style={{ color: "#fff", opacity: 0.9, marginTop: "10px" }}>
            You must donate at least this much to become an approver.
          </div>
        ),
        style: cardStyle,
      },
      {
        header: (
          <div style={{ color: "#fff", fontSize: "1.8rem" }}>
            {requestsCount}
          </div>
        ),
        meta: (
          <div style={{ color: "#00d2ff", fontWeight: "bold" }}>
            Total Requests
          </div>
        ),
        description: (
          <div style={{ color: "#fff", opacity: 0.9, marginTop: "10px" }}>
            Proposed expenses that need approval from contributors.
          </div>
        ),
        style: cardStyle,
      },
      {
        header: (
          <div style={{ color: "#fff", fontSize: "1.8rem" }}>
            {approversCount}
          </div>
        ),
        meta: (
          <div style={{ color: "#00d2ff", fontWeight: "bold" }}>
            Total Backers
          </div>
        ),
        description: (
          <div style={{ color: "#fff", opacity: 0.9, marginTop: "10px" }}>
            The number of unique contributors for this campaign.
          </div>
        ),
        style: cardStyle,
      },

      {
        header: (
          <div style={{ color: "#fff", fontSize: "1.8rem" }}>
            {balance || "0"} <span style={{ fontSize: "1rem", color: "#00d2ff" }}>Wei</span>
          </div>
        ),
        meta: (
          <div style={{ color: "#00d2ff", fontWeight: "bold" }}>
            REMAINING BALANCE
          </div>
        ),
        description: (
          <div style={{ color: "#fff", opacity: 0.9, marginTop: "10px" }}>
            The total amount of funds currently held in this contract.
          </div>
        ),
        style: cardStyle,
      },
    ];

    return <Card.Group itemsPerRow={2} stackable items={items} />;
  }

  render() {
    return (
      <Layout>
        <div style={{ paddingBottom: "50px" }}>
          <h2
            style={{
              color: "#111010ff",
              margin: "30px 0",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Icon
              name="info circle"
              style={{ color: "#00d2ff", marginRight: "15px" }}
            />
            Campaign Insights
          </h2>

          <Grid>
            <Grid.Row>
              <Grid.Column width={10}>{this.renderCards()}</Grid.Column>

              <Grid.Column width={6}>
                <div
                  style={{
                    padding: "30px",
                    background: "rgba(15, 15, 15, 0.95)",
                    borderRadius: "20px",
                    border: "2px solid rgba(0, 210, 255, 0.4)",
                    textAlign: "center",
                    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
                  }}
                >
                  <Icon
                    name="ethereum"
                    size="huge"
                    style={{ color: "#00d2ff", marginBottom: "20px" }}
                  />
                  <h3 style={{ color: "#fff" }}>Contribute Now</h3>
                  <p style={{ color: "#ccc", lineHeight: "1.5" }}>
                    Join the community and get voting rights on all future fund
                    requests.
                  </p>

                  <div
                    style={{
                      marginTop: "30px",
                      padding: "20px",
                      border: "1px dashed #00d2ff",
                      borderRadius: "10px",
                    }}
                  >
                    <p style={{ color: "#00d2ff", fontWeight: "bold" }}>
                      <ContributeForm address={this.props.address}/>
                    </p>
                  </div>
                </div>
              </Grid.Column>
            </Grid.Row>

            <Grid.Row>
              <Grid.Column>
                <Link route={`/campaigns/${this.props.address}/requests`}>
                  <a>
                    <Button
                      icon
                      labelPosition="left"
                      size="large"
                      style={{
                        background: "linear-gradient(45deg, #00d2ff, #3a7bd5)",
                        color: "#fff",
                        borderRadius: "12px",
                        marginTop: "20px",
                      }}
                    >
                      <Icon name="list alternate outline" />
                      View Spending Requests
                    </Button>
                  </a>
                </Link>
              </Grid.Column>
            </Grid.Row>
          </Grid>
        </div>
      </Layout>
    );
  }
}

export default CampaignShow;
