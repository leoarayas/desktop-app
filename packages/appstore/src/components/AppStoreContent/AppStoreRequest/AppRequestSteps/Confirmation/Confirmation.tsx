import { ApiResponse, Visibility } from '@src/app-request/duck';
import * as React from 'react';
import { ThemeTypes, theme } from '@getstation/theme';
import AppRequestError
  from '@src/components/AppStoreContent/AppStoreRequest/AppRequestSteps/AppRequestError/AppRequestError';
import AppRequestStepsButtons
  from '@src/components/AppStoreContent/AppStoreRequest/AppRequestStepsButtons/AppRequestStepsButtons';

const getStyles = (theme: ThemeTypes) => ({
  stepContainer: {
    maxWidth: 310,
    position: 'absolute' as const,
    top: 64,
    left: 0,
  },
  stepContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 38,
  },
  logo: {
    width: 60,
    borderRadius: 60,
    marginBottom: 11,
  },
  appName: {
    fontSize: 14,
    fontWeight: 700,
    color: '#363636',
    marginBottom: 25,
  },
  title: {
    textAlign: 'center' as const,
    marginTop: 0,
  },
  text: {
    fontSize: 17,
    color: '#4a4a4a',
    textAlign: 'center' as const,
  },
  closeButton: {
    marginTop: 10,
  },
  imageUploadedBg: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 60,
    height: 60,
    marginBottom: 11,
    borderRadius: 100,
    overflow: 'hidden',
  },
  imageUploaded: {
    ...theme.mixins.size(60),
  },
});

interface IStateProps {
  name: string,
  logoURL: string,
  themeColor: string,
  visibility: Visibility,
  apiResponse: ApiResponse,
  installApplicationAfterAdd: () => void,
}

interface IDispatchProps {
  onCancel: () => void,
}

export type ConfirmationProps = IStateProps & IDispatchProps;

export default class Confirmation extends React.PureComponent<ConfirmationProps, {}> {

  render() {
    const {
      name,
      logoURL,
      themeColor,
      visibility,
      apiResponse,
      onCancel,
      installApplicationAfterAdd,
    } = this.props;

    const styles = getStyles(theme);

    if (apiResponse === ApiResponse.Error) {
      return (
        <div style={styles.stepContainer}>
          <AppRequestError />
          <AppRequestStepsButtons
            isOnContinueBtn={false}
            onCancelBtnText={'Go to App Store'}
            onCancel={onCancel}
          />
        </div>
      );
    }

    if (visibility === Visibility.Public) {
      return (
        <div style={styles.stepContainer}>
          <div style={styles.stepContent}>
            <img style={styles.logo} src={logoURL}/>
            <div style={styles.appName}>{name}</div>
            <h4 style={styles.title}>Your submission is complete.</h4>
            <div style={styles.text}>
              We'll let you know by email when we decide to add {name} to the public app store.
            </div>
          </div>
          <AppRequestStepsButtons
            isOnContinueBtn={false}
            onCancelBtnText={'Go to App Store'}
            onCancel={onCancel}
          />
        </div>
      );
    }

    return (
      <div style={styles.stepContainer}>
        <div style={styles.stepContent}>
          <div style={{ ...styles.imageUploadedBg, backgroundColor: themeColor }}>
            <img src={logoURL} style={styles.imageUploaded} />
          </div>
          <h4 style={styles.appName}>{name}</h4>
          <div style={styles.text}>Your app has been successfully added<br/>to your app store!</div>
        </div>
        <AppRequestStepsButtons
          onCancelBtnText={'Go to App Store'}
          onContinueBtnText={'Install now'}
          onCancel={onCancel}
          onContinue={installApplicationAfterAdd}
        />
      </div>
    );
  }
}