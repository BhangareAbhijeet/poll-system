import React, { Component } from 'react';
import { createPoll } from '../util/APIUtils';
import { APP_NAME, MAX_CHOICES, POLL_QUESTION_MAX_LENGTH, POLL_CHOICE_MAX_LENGTH } from '../constants';
import './NewPoll.css';
import Button from '../common/ui/Button';
import Icon from '../common/ui/Icon';
import Input from '../common/ui/Input';
import Select from '../common/ui/Select';
import Textarea from '../common/ui/Textarea';
import { notification } from '../common/NotificationCenter';

class NewPoll extends Component {
    constructor(props) {
        super(props);
        this.state = {
            question: {
                text: ''
            },
            choices: [{
                text: ''
            }, {
                text: ''
            }],
            pollLength: {
                days: 1,
                hours: 0
            }
        };
        this.addChoice = this.addChoice.bind(this);
        this.removeChoice = this.removeChoice.bind(this);
        this.handleSubmit = this.handleSubmit.bind(this);
        this.handleQuestionChange = this.handleQuestionChange.bind(this);
        this.handleChoiceChange = this.handleChoiceChange.bind(this);
        this.handlePollDaysChange = this.handlePollDaysChange.bind(this);
        this.handlePollHoursChange = this.handlePollHoursChange.bind(this);
        this.isFormInvalid = this.isFormInvalid.bind(this);
    }

    addChoice(event) {
        const choices = this.state.choices.slice();        
        this.setState({
            choices: choices.concat([{
                text: ''
            }])
        });
    }

    removeChoice(choiceNumber) {
        const choices = this.state.choices.slice();
        this.setState({
            choices: [...choices.slice(0, choiceNumber), ...choices.slice(choiceNumber+1)]
        });
    }

    handleSubmit(event) {
        event.preventDefault();
        const pollData = {
            question: this.state.question.text,
            choices: this.state.choices.map(choice => {
                return {text: choice.text} 
            }),
            pollLength: this.state.pollLength
        };

        createPoll(pollData)
        .then(response => {
            this.props.history.push("/");
        }).catch(error => {
            if(error.status === 401) {
                this.props.handleLogout('/login', 'error', 'You have been logged out. Please login create poll.');    
            } else {
                notification.error({
                    message: APP_NAME,
                    description: error.message || 'Sorry! Something went wrong. Please try again!'
                });              
            }
        });
    }

    validateQuestion = (questionText) => {
        if(questionText.length === 0) {
            return {
                validateStatus: 'error',
                errorMsg: 'Please enter your question!'
            }
        } else if (questionText.length > POLL_QUESTION_MAX_LENGTH) {
            return {
                validateStatus: 'error',
                errorMsg: `Question is too long (Maximum ${POLL_QUESTION_MAX_LENGTH} characters allowed)`
            }    
        } else {
            return {
                validateStatus: 'success',
                errorMsg: null
            }
        }
    }

    handleQuestionChange(event) {
        const value = event.target.value;
        this.setState({
            question: {
                text: value,
                ...this.validateQuestion(value)
            }
        });
    }

    validateChoice = (choiceText) => {
        if(choiceText.length === 0) {
            return {
                validateStatus: 'error',
                errorMsg: 'Please enter a choice!'
            }
        } else if (choiceText.length > POLL_CHOICE_MAX_LENGTH) {
            return {
                validateStatus: 'error',
                errorMsg: `Choice is too long (Maximum ${POLL_CHOICE_MAX_LENGTH} characters allowed)`
            }    
        } else {
            return {
                validateStatus: 'success',
                errorMsg: null
            }
        }
    }

    handleChoiceChange(event, index) {
        const choices = this.state.choices.slice();
        const value = event.target.value;

        choices[index] = {
            text: value,
            ...this.validateChoice(value)
        }

        this.setState({
            choices: choices
        });
    }


    handlePollDaysChange(value) {
        const pollLength = Object.assign(this.state.pollLength, {days: value});
        this.setState({
            pollLength: pollLength
        });
    }

    handlePollHoursChange(value) {
        const pollLength = Object.assign(this.state.pollLength, {hours: value});
        this.setState({
            pollLength: pollLength
        });
    }

    isFormInvalid() {
        if(this.state.question.validateStatus !== 'success') {
            return true;
        }
    
        for(let i = 0; i < this.state.choices.length; i++) {
            const choice = this.state.choices[i];            
            if(choice.validateStatus !== 'success') {
                return true;
            }
        }
    }

    render() {
        const choiceViews = [];
        this.state.choices.forEach((choice, index) => {
            choiceViews.push(<PollChoice key={index} choice={choice} choiceNumber={index} removeChoice={this.removeChoice} handleChoiceChange={this.handleChoiceChange}/>);
        });

        return (
            <div className="new-poll-container">
                <h1 className="page-title">Create a poll</h1>
                <p className="page-description">Put a good question out there and see what the community thinks.</p>
                <div className="new-poll-content">
                    <form onSubmit={this.handleSubmit} className="create-poll-form space-y-4">
                        <div className="poll-form-row">
                            <label htmlFor="question" className="mb-1.5 block text-sm font-medium text-slate-600">Your question</label>
                            <Textarea
                                id="question"
                                placeholder="Enter your question"
                                rows={4}
                                name="question"
                                value={this.state.question.text}
                                aria-invalid={this.state.question.validateStatus === 'error'}
                                onChange={this.handleQuestionChange}
                            />
                            {this.state.question.errorMsg ? (
                                <p className="mt-1 text-xs text-rose-600" role="alert">{this.state.question.errorMsg}</p>
                            ) : null}
                        </div>
                        {choiceViews}
                        <div className="poll-form-row">
                            <Button type="button" variant="outline" onClick={this.addChoice} disabled={this.state.choices.length === MAX_CHOICES}>
                                <Icon type="plus" /> Add a choice
                            </Button>
                        </div>
                        <div className="poll-form-row grid gap-4 sm:grid-cols-[1fr_auto_auto] sm:items-center">
                            <span className="text-sm font-medium text-slate-600">Poll length</span>
                            <label className="flex items-center gap-2 text-sm text-slate-600">
                                <Select
                                    name="days"
                                    value={this.state.pollLength.days}
                                    onChange={event => this.handlePollDaysChange(Number(event.target.value))}
                                >
                                    {Array.from(Array(8).keys()).map(i => <option key={i} value={i}>{i}</option>)}
                                </Select>
                                Days
                            </label>
                            <label className="flex items-center gap-2 text-sm text-slate-600">
                                <Select
                                    name="hours"
                                    value={this.state.pollLength.hours}
                                    onChange={event => this.handlePollHoursChange(Number(event.target.value))}
                                >
                                    {Array.from(Array(24).keys()).map(i => <option key={i} value={i}>{i}</option>)}
                                </Select>
                                Hours
                            </label>
                        </div>
                        <div className="poll-form-row">
                            <Button
                                type="submit"
                                size="large"
                                disabled={this.isFormInvalid()}
                                className="create-poll-form-button"
                            >
                                Create Poll
                            </Button>
                        </div>
                    </form>
                </div>    
            </div>
        );
    }
}

function PollChoice(props) {
    return (
        <div className="poll-form-row">
            <label className="mb-1.5 block text-sm font-medium text-slate-600" htmlFor={`choice-${props.choiceNumber}`}>
                Choice {props.choiceNumber + 1}
            </label>
            <div className="flex items-center gap-2">
                <Input
                    id={`choice-${props.choiceNumber}`}
                    placeholder={`Choice ${props.choiceNumber + 1}`}
                    value={props.choice.text}
                    aria-invalid={props.choice.validateStatus === 'error'}
                    onChange={(event) => props.handleChoiceChange(event, props.choiceNumber)}
                />
                {props.choiceNumber > 1 ? (
                    <button
                        type="button"
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
                        aria-label={`Remove choice ${props.choiceNumber + 1}`}
                        onClick={() => props.removeChoice(props.choiceNumber)}
                    >
                        <Icon type="close" />
                    </button>
                ) : null}
            </div>
            {props.choice.errorMsg ? (
                <p className="mt-1 text-xs text-rose-600" role="alert">{props.choice.errorMsg}</p>
            ) : null}
        </div>
    );
}


export default NewPoll;