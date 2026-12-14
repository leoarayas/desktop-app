import * as React from 'react';
import AppRequestStepsButtons
  from '@src/components/AppStoreContent/AppStoreRequest/AppRequestStepsButtons/AppRequestStepsButtons';

const styles = {
  stepContainer: {
    marginTop: 64,
  },
  stepContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 38,
  },
  text: {
    fontSize: 17,
    color: '#4a4a4a',
    textAlign: 'center',
  },
};

interface IDispatchProps {
  onClose: () => void,
}

type Props = IDispatchProps;

export default class LegacyBxApiApp extends React.PureComponent<Props, {}> {
  render() {
    const { onClose } = this.props;

    return (
      <div style={styles.stepContainer}>
        <div style={styles.stepContent}>
          <div style={styles.text}>
            You are using an outdated version of Station with missing features. Stay safe and restart your Station.
          </div>
        </div>
        <AppRequestStepsButtons
          isOnContinueBtn={false}
          onCancelBtnText={'Close'}
          onCancel={onClose}
        />
      </div>
    );
  }
}