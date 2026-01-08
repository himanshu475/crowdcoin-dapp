import React, { Component } from "react";
import { Button, Table, Icon } from "semantic-ui-react";
import { Link } from "../../../routes";
import Layout from "../../../components/Layout";
import Campaign from "../../../ethereum/campaign";
import web3 from "../../../ethereum/web3";
import RequestRow from "../../../components/RequestRow";

class RequestsIndex extends Component {
  state = {
    currentAccount: "",
  };
  static async getInitialProps(props) {
    const { address } = props.query;
    const campaign = Campaign(address);

    const summary = await campaign.methods.getSummary().call();
    const manager = summary[4];

    const requestCount = await campaign.methods.getRequestsCount().call();

    const requests = await Promise.all(
      Array(parseInt(requestCount))
        .fill()
        .map((element, index) => {
          return campaign.methods.requests(index).call();
        })
    );

    return {
      address,
      requests,
      requestCount,
      manager,
      approversCount: summary[3].toString(),
    };
  }
  async componentDidMount() {
    const accounts = await web3.eth.getAccounts();
    this.setState({ currentAccount: accounts[0] });
  }

  renderRows() {
    return this.props.requests.map((request, index) => {
      return (
        <RequestRow
          key={index}
          id={index}
          request={request}
          address={this.props.address}
          approversCount={this.props.approversCount}
        />
      );
    });
  }

  render() {
    const { Header, Row, HeaderCell, Body } = Table;
    const { address, manager } = this.props;

    const isManager = this.state.currentAccount === manager;

    return (
      <Layout>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
            marginTop: "10px",
          }}
        >
          <h3
            style={{
              color: "#000000ff",
              margin: 0,
              fontSize: "1.8rem",
              fontWeight: "300",
              letterSpacing: "1px",
              textTransform: "uppercase",
              borderLeft: "4px solid #00d2ff",
              paddingLeft: "15px",
            }}
          >
            Spending History
          </h3>

          {/* ONLY show button if isManager is true */}
          {isManager && (
            <Link route={`/campaigns/${address}/requests/new`}>
              <a>
                <Button
                  primary
                  icon="add"
                  labelPosition="left"
                  content="Add Request"
                  style={{
                    background: "linear-gradient(45deg, #00d2ff, #3a7bd5)",
                    borderRadius: "8px",
                    boxShadow: "0 4px 15px rgba(0, 210, 255, 0.3)",
                  }}
                />
              </a>
            </Link>
          )}
        </div>

        <Table
          style={{
            background: "rgba(15, 15, 15, 0.85)",
            color: "#fff",
            border: "1px solid rgba(0, 210, 255, 0.3)",
          }}
        >
          <Header>
            <Row>
              <HeaderCell
                style={{ background: "transparent", color: "#00d2ff" }}
              >
                ID
              </HeaderCell>
              <HeaderCell
                style={{ background: "transparent", color: "#00d2ff" }}
              >
                Description
              </HeaderCell>
              <HeaderCell
                style={{ background: "transparent", color: "#00d2ff" }}
              >
                Amount (Wei)
              </HeaderCell>
              <HeaderCell
                style={{ background: "transparent", color: "#00d2ff" }}
              >
                Recipient
              </HeaderCell>
              <HeaderCell
                style={{ background: "transparent", color: "#00d2ff" }}
              >
                Approval Count
              </HeaderCell>
              <HeaderCell
                style={{ background: "transparent", color: "#00d2ff" }}
              >
                Approve
              </HeaderCell>
              <HeaderCell
                style={{ background: "transparent", color: "#00d2ff" }}
              >
                Finalize
              </HeaderCell>
            </Row>
          </Header>
          <Body>{this.renderRows()}</Body>
        </Table>
      </Layout>
    );
  }
}

export default RequestsIndex;
