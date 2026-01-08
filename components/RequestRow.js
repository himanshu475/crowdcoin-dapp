import React, { Component } from 'react';
import { Table, Button, Icon } from 'semantic-ui-react';
import web3 from '../ethereum/web3';
import Campaign from '../ethereum/campaign';
import { Router } from '../routes';

class RequestRow extends Component {
  state={
    approveLoading:false,
    finalizeLoading:false
  };

  onFinalize=async()=>{
    const campaign=Campaign(this.props.address);

    this.setState({finalizeLoading:true});

    try{
      const accounts=await web3.eth.getAccounts();

      await campaign.methods.finalizeRequest(this.props.id).send({
        from:accounts[0]
      });
      Router.pushRoute(`/campaigns/${this.props.address}/requests`);
    }
    catch(err){
      console.log(err);

    }

    this.setState({finalizeLoading:false});
  };

  onApprove=async()=>{
    const campaign=Campaign(this.props.address);

    this.setState({approveLoading:true});
    try{
      const accounts=await web3.eth.getAccounts();

      await campaign.methods.approveRequests(this.props.id).send({
        from:accounts[0]
      });

      Router.replaceRoute(`/campaigns/${this.props.address}/requests`);
    }
    catch(err){
      console.log(err);
    }

    this.setState({approveLoading:false});
  };

  render() {
  const { Row, Cell } = Table;
  const { id, request, approversCount } = this.props;
  const readyToFinalize = request.approvalCount > approversCount / 2;
    const readyStyle = {
    backgroundColor: 'rgba(0, 210, 255, 0.15)', // Light neon blue/cyan glow
    borderLeft: '5px solid #00d2ff' // Accent bar on the left
  };
  return (
    <Row 
      disabled={request.complete} 
      
      // Ensure the background stays dark even when disabled
      style={readyToFinalize && !request.complete ? readyStyle : null}
    >
      <Cell style={{ color: request.complete ? '#666' : '#fff' }}>{id}</Cell>
      <Cell style={{ color: request.complete ? '#666' : '#fff' }}>{request.description}</Cell>
      <Cell style={{ color: request.complete ? '#666' : '#fff' }}>{request.value.toString()}</Cell>
      <Cell style={{ color: request.complete ? '#666' : '#fff' }}>{request.recipient}</Cell>
      <Cell style={{ color: request.complete ? '#666' : '#fff' }}>
        {request.approvalCount.toString()}/{approversCount}
      </Cell>
      
      <Cell>
        {request.complete ? null : (
          <Button color="green" basic loading={this.state.approveLoading} onClick={this.onApprove}>
            Approve
          </Button>
        )}
      </Cell>
      
      <Cell>
        {request.complete ? (
          // Use a bright color for the "COMPLETE" label to make it pop
          <span style={{ color: '#00d2ff', fontWeight: 'bold', letterSpacing: '1px' }}>
            <Icon name="check circle" /> COMPLETE
          </span>
        ) : (
          <Button color="teal" basic loading={this.state.finalizeLoading} onClick={this.onFinalize}>
            Finalize
          </Button>
        )}
      </Cell>
    </Row>
  );
}
}

export default RequestRow;