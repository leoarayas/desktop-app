import { AppStoreContext } from '@src/context';
import { ApplicationsAvailable } from '@src/graphql/queries';
import * as React from 'react';
import { ContextEnvPlatform } from '@src/app';
import AppRequestStepsButtons
  from '@src/components/AppStoreContent/AppStoreRequest/AppRequestStepsButtons/AppRequestStepsButtons';
import AppRequestStepsChooserItem
  from '@src/components/AppStoreContent/AppStoreRequest/AppRequestStepsChooserItem/AppRequestStepsChooserItem';

const styles = {
  stepContainer: {
    position: 'absolute' as const,
    top: 39,
    left: 0,
    width: '100%',
  },
  application: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  list: {
    overflow: 'auto',
    boxSizing: 'border-box' as const,
  },
  separator: {
    marginTop: 15,
    border: 'none',
    height: 1,
    width: '100%',
    backgroundColor: '#F4F4F4',
  },
  itemWrapper: {
    marginTop: 30,
  },
  controlsContainer: {
    marginTop: 40,
  },
};

interface IStateProps {
  appName: string,
  similarApplications: ApplicationsAvailable[],
  animAppearDirection: boolean,
  animExitDirection: boolean,
}

interface IDispatchProps {
  onCancel: () => void,
  onAddApplication: (applicationId: string, manifestURL: string) => void,
  onNext: () => void,
}

export type DisambiguationProps = IStateProps & IDispatchProps;

export default class Disambiguation extends React.PureComponent<DisambiguationProps, {}> {
  renderWithContext(appStoreContext: ContextEnvPlatform | undefined) {
    const { appName, onCancel, onNext, onAddApplication, similarApplications } = this.props;

    const applicationsList = similarApplications.map(app => {
      const applicationId = appStoreContext === ContextEnvPlatform.LegacyBxApiApp ?
        app.previousServiceId :
        app.id;

      return (
        <AppRequestStepsChooserItem
          key={app.id}
          title={app.name}
          subTitle={(app.category) ? app.category.name : 'Miscellaneous'}
          btnText={'Install'}
          value={app.id}
          onSelect={() => onAddApplication(applicationId, app.bxAppManifestURL)}
        />
      );
    });

    const listHeight = similarApplications.length < 3 ? similarApplications.length * 70 : 180;

    return (
      <div style={styles.stepContainer}>
        <p>Did you mean?</p>
        <div style={{ ...styles.list, height: listHeight }}>{applicationsList}</div>

        <hr style={styles.separator}/>

        <div style={styles.itemWrapper}>
          <AppRequestStepsChooserItem
            title={appName}
            btnText={'Add'}
            value={null}
            onSelect={onNext}
          />
        </div>

        <div style={styles.controlsContainer}>
          <AppRequestStepsButtons
            isOnContinueBtn={false}
            onCancelBtnText={'Back'}
            onCancel={onCancel}
          />
        </div>
      </div>
    );
  }

  render() {
    return (
      <AppStoreContext.Consumer>{
        (context) => this.renderWithContext(context)
    }</AppStoreContext.Consumer>
    );

  }
}