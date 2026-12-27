import { Component } from 'preact'
import { route } from 'preact-router'

export default class Redirect extends Component {
	componentDidMount() {
		// On a first page load the router is mounted after its children,
		// and it ignores route changes before that
		queueMicrotask(() => route(this.props.to, true))
	}
	render() {
		return null
	}
}
