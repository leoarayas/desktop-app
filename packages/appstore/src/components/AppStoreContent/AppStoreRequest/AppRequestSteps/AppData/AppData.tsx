import { Hint, STYLE } from '@getstation/theme';
import { Visibility } from '@src/app-request/duck';
import * as React from 'react';
import { ThemeTypes, theme } from '@getstation/theme';
import * as uuid from 'uuid';
import AppRequestStepsButtons
  from '@src/components/AppStoreContent/AppStoreRequest/AppRequestStepsButtons/AppRequestStepsButtons';
import AppRequestStepsInput
  from '@src/components/AppStoreContent/AppStoreRequest/AppRequestStepsInput/AppRequestStepsInput';
import { svgIconsURLs } from '@src/shared/constants/constants';

const StripeImg = 'url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAJUlEQVQoU2N89+7dfwY0ICQkxIguxjgUFKI7GsTH5m4M3w1ChQDSWCb4Kwsr/AAAAABJRU5ErkJggg==)';

const getStyles = (theme: ThemeTypes) => ({
  stepContainer: {
    maxWidth: 310,
    marginTop: 21,
    width: '100%',
  },
  label: {
    display: 'block',
    fontSize: 14,
    fontWeight: 'bold' as const,
    color: '#363636',
  },
  itemContainer: {
    position: 'relative' as const,
  },
  subLabel: {
    fontFamily: 'Asap',
    fontSize: 12,
    color: '#949494',
  },
  subLabelError: {
    position: 'absolute' as const,
    top: -20,
    left: 0,
    fontSize: 12,
    color: theme.colors.error,
  },
  inputColorWrapper: {
    display: 'flex',
    margin: '23px 0 30px',
  },
  themeColorRender: {
    display: 'inline-flex',
    ...theme.mixins.size(35),
    border: '1px solid rgba(146, 166, 184, .30)',
    borderRadius: 6,
    marginRight: 10,
    background: StripeImg,
  },
  inputColorText: {
    width: 80,
    height: 35,
    padding: '0 10px',
    border: '1px solid rgba(146, 166, 184, .30)',
    borderRadius: 6,
    fontSize: 13,
    outline: 'none',
  },
  colorWheelWrapper: {
    display: 'inline-flex',
    marginLeft: 12,
  },
  inputColor: {
    ...theme.mixins.size(20),
    border: '1px solid rgba(146, 166, 184, .30)',
    borderRadius: 6,
    verticalAlign: 'middle' as const,
    marginTop: 6,
    outline: 'none',
    position: 'absolute' as const,
    opacity: 0,
    cursor: 'pointer',
  },
  uploadWrapper: {
    display: 'flex',
    alignItems: 'center',
    margin: '17px 0 20px',
  },
  uploadButton: {
    width: 50,
    height: 50,
    paddingTop: 5,
    borderRadius: 100,
    border: 0,
    outline: 'none',
    backgroundColor: '#333',
    cursor: 'pointer',
  },
  uploadInfo: {
    fontSize: 12,
    lineHeight: '18px',
    color: '#949494',
    marginLeft: 35,
  },
  imageUploadedWrapper: {
    position: 'relative' as const,
    margin: '17px 0 20px',
  },
  imageUploadedBg: {
    ...theme.mixins.flexbox.containerCenter,
    width: 50,
    height: 50,
    borderRadius: 100,
    overflow: 'hidden',
  },
  imageUploaded: {
    ...theme.mixins.size(50),
  },
  imageRemoveIcon: {
    position: 'absolute' as const,
    left: 50,
    top: -5,
    cursor: 'pointer',
  },
  select: {
    marginBottom: 30,
    position: 'relative' as const,
  },
  selectContainer: {
    maxWidth: 67,
    height: 30,
    backgroundColor: '#e7ecf0',
    paddingLeft: 4,
    borderRadius: 7,
    margin: '6px 0 20px',
    cursor: 'pointer',
    position: 'relative' as const,
  },
  selectIcon: {
    width: 30,
    height: 30,
    filter: 'brightness(0) saturate(0%) invert(0%) sepia(0%) hue-rotate(0) brightness(100%) contrast(100%)',
  },
  selectList: {
    display: 'none',
    flexWrap: 'wrap' as const,
    minWidth: 330,
    maxWidth: 330,
    backgroundColor: '#e7ecf0',
    padding: '5px 9px 3px 9px',
    boxShadow: '0 2px 4px 0 rgba(0, 0, 0, 0.1)',
    borderRadius: 7,
    position: 'absolute' as const,
    top: 56,
    zIndex: 1,
  },
  selectListVisible: {
    display: 'flex',
  },
  selectItem: {
    display: 'flex',
    width: 36,
    height: 36,
    opacity: 0.5,
    cursor: 'pointer',
    transition: 'opacity .2s',
    margin: '0 3px 2px 0',
  },
  selectItemIcon: {
    filter: 'brightness(0) saturate(0%) invert(0%) sepia(0%) hue-rotate(0) brightness(100%) contrast(100%)',
    width: '100%',
  },
  inputContainer: {
    marginTop: 20,
    marginBottom: 30,
  },
});

export interface IProps {
  appName: string,
  logoURL: string,
  themeColor: string,
  signinURL: string,
  errorInputColor?: string,
  errorLogoURL?: string,
  errorSigninURL?: string,
  visibility?: Visibility,
  onCancel?: () => void,
  onSubmit?: () => void,
  animExitDirection?: boolean,
  handleChangeThemeColor: (themeColor: string) => void,
  handleChangeLogoURL: (logoURL: string) => void,
  handleChangeSigninUrl: (signinURL: string) => void,
}

interface IState {
  selectedIconUrl: string,
  isSelectionShown: boolean,
}

export default class AppData extends React.PureComponent<IProps, IState> {
  static defaultState = {
    selectedIconUrl: '',
    isSelectionShown: false,
  };

  selectIconsRef: React.RefObject<HTMLDivElement>;

  constructor(props: IProps) {
    super(props);

    this.state = AppData.defaultState;
    this.selectIconsRef = React.createRef();

    this.onChangeSigninURL = this.onChangeSigninURL.bind(this);
    this.onCancel = this.onCancel.bind(this);
    this.onSubmit = this.onSubmit.bind(this);
    this.updateIconColorValue = this.updateIconColorValue.bind(this);
  }

  componentDidMount() {
    document.addEventListener('click', this.handleClickOutside);
  }

  componentWillUnmount() {
    document.removeEventListener('click', this.handleClickOutside);
  }

  onChangeSigninURL(value: string) {
    this.props.handleChangeSigninUrl(value);
  }

  onSubmit() {
    const { onSubmit } = this.props;
    onSubmit && onSubmit();
  }

  onCancel() {
    const { onCancel } = this.props;
    onCancel && onCancel();
  }

  updateIconColorValue(event: React.ChangeEvent<HTMLInputElement>) {
    this.props.handleChangeThemeColor(event.target.value);
  }

  handleOpenSelect = () => {
    this.setState({
      ...this.state,
      isSelectionShown: !this.state.isSelectionShown,
    });
  }

  handleChooseIcon = (iconUrl: string) => {
    this.setState({
      ...this.state,
      selectedIconUrl: iconUrl,
      isSelectionShown: false,
    });

    this.props.handleChangeLogoURL(iconUrl);
  }

  handleClickOutside = (e: Event) => {
    if (this.selectIconsRef.current && !this.selectIconsRef.current.contains(e.target as Node)) {
      this.setState({
        ...this.state,
        isSelectionShown: false,
      });
    }
  }

  render() {
    const styles = getStyles(theme);

    const {
      appName,
      onCancel,
      visibility,
      isControlsVisible = true,
      themeColor,
      signinURL,
      errorInputColor,
      errorLogoURL,
      errorSigninURL,
    } = this.props;
    const { selectedIconUrl, isSelectionShown } = this.state;

    const selectIconOptions = svgIconsURLs.map((iconUrl: string) => {
      return (
        <div
          key={uuid.v4()}
          style={styles.selectItem}
          onClick={() => this.handleChooseIcon(iconUrl)}
        >
          <img src={iconUrl} alt={'icon'} style={styles.selectItemIcon}/>
        </div>
      );
    });
    const defaultIconUrl = svgIconsURLs[0];
    const selectedIcon = selectedIconUrl || defaultIconUrl;

    return (
      <div style={styles.stepContainer}>
        { visibility !== Visibility.Public &&
          <React.Fragment>
            <div style={styles.label}>App icon color</div>
            <div style={styles.itemContainer}>
              {errorInputColor && <div style={styles.subLabelError}>{errorInputColor}</div>}
              <div style={styles.inputColorWrapper}>
                <div style={{ ...styles.themeColorRender, background: themeColor || '#292929' }} />
                <input
                  style={styles.inputColorText}
                  type="text"
                  value={themeColor}
                  placeholder={'#292929'}
                  onChange={this.updateIconColorValue}
                />
                <div style={styles.colorWheelWrapper}>
                  <input style={styles.inputColor} type="color" value={themeColor} onChange={this.updateIconColorValue} />
                  <img src="/static/color-wheel.svg" alt="color wheel"/>
                </div>
              </div>
            </div>
          </React.Fragment>
        }

        {visibility !== Visibility.Public &&
          <React.Fragment>
            <div style={styles.label}>{appName} Logo</div>

            <div style={styles.itemContainer}>
              {errorLogoURL && <div style={styles.subLabelError}>{errorLogoURL}</div>}
                <div style={styles.select}>
                  <div style={styles.subLabel}><strong>Select an icon</strong></div>
                  <div
                    style={styles.selectContainer}
                    ref={this.selectIconsRef}
                    onClick={this.handleOpenSelect}
                  >
                    <img src={selectedIcon} alt="icon" style={styles.selectIcon}/>
                  </div>
                  <div
                    style={{ ...styles.selectList, ...(isSelectionShown && styles.selectListVisible) }}
                  >
                    {selectIconOptions}
                  </div>
                </div>

            </div>
          </React.Fragment>
        }

        <Hint style={STYLE.DARK} tooltip={'Enter the URL of the page used to login into the app'}>
          <div style={styles.label}>{appName} login URL</div>
        </Hint>

        <div style={styles.inputContainer}>
          <AppRequestStepsInput
            placeholder={'https://website.com/login'}
            value={signinURL}
            maxLength={100}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => this.onChangeSigninURL(e.target.value)}
            error={errorSigninURL}
          />
        </div>

        {isControlsVisible &&
          <AppRequestStepsButtons
            onCancelBtnText={'Back'}
            onContinueBtnText={visibility === Visibility.Public ? 'Request' : 'Add'}
            onCancel={onCancel}
            onContinue={this.onSubmit}
          />
        }

      </div>
    );
  }
}