import * as React from 'react';
import AppRequestStepsButtons
  from '@src/components/AppStoreContent/AppStoreRequest/AppRequestStepsButtons/AppRequestStepsButtons';
import AppRequestStepsInput
  from '@src/components/AppStoreContent/AppStoreRequest/AppRequestStepsInput/AppRequestStepsInput';

const styles = {
  stepContainer: {
    maxWidth: 300,
    marginTop: 48,
    position: 'absolute' as const,
    top: 39,
    left: 0,
    width: '100%',
  },
  subTitle: {
    fontSize: 18,
    fontWeight: 500,
    color: '#292929',
    marginBottom: 30,
  },
  inputContainer: {
    marginBottom: 38,
  },
};

interface IState {
  appName: string,
  error?: string,
}

interface IStateProps {
  name: string,
  animAppearDirection: boolean,
  animExitDirection: boolean,
}

interface IDispatchProps {
  onNext: (appName: string) => void,
}

export type Props = IStateProps & IDispatchProps;

export default class AppName extends React.PureComponent<Props, IState> {
  private static minAppNameLength = 2;
  private static defaultState: IState = {
    appName: '',
    error: undefined,
  };

  constructor(props: Props) {
    super(props);
    this.state = { ...AppName.defaultState, appName: props.name || '' };

    this.onChange = this.onChange.bind(this);
    this.onContinue = this.onContinue.bind(this);
  }

  onChange(value: string) {
    const { error } = this.state;
    const errorDerivedFromNewValue = error && this.appNameIsValid(value) ? undefined : error;

    this.setState({ appName: value, error: errorDerivedFromNewValue });
  }

  onContinue() {
    const { onNext } = this.props;
    const { appName } = this.state;

    if (this.appNameIsValid(appName)) {
      onNext(appName);
      this.setState(AppName.defaultState);
      return;
    }

    this.setState({ error: 'Enter an app name' });
  }

  appNameIsValid(value: string) {
    return value.trim().length > AppName.minAppNameLength;
  }

  render() {
    const { appName, error } = this.state;

    return (
      <div style={styles.stepContainer}>
        <div style={styles.subTitle}>What's your app name?</div>
        <div style={styles.inputContainer}>
          <AppRequestStepsInput
            placeholder={'Add a custom app'}
            value={appName && appName}
            maxLength={100}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => this.onChange(e.target.value)}
            error={error}
          />
        </div>
        <AppRequestStepsButtons
          onContinueBtnText={'Next'}
          onContinue={this.onContinue}
        />
      </div>
    );
  }
}