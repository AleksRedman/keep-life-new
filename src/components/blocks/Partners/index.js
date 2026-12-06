import React from 'react';
import { connect } from 'dva'
import PropTypes from 'prop-types';
import classNames from 'classnames'
import DiamontBankImg from '../../../assets/img/diamont_bank.jpeg';
import ExtremeLTDImg from '../../../assets/img/extreme_ltd.png';
import FirstMemImg from '../../../assets/img/first_mem.jpeg';
import IcrossCanadaImg from '../../../assets/img/icross_canada.png';
import LRMRImg from '../../../assets/img/LRMR.png';
import MedeximImg from '../../../assets/img/medexim.png';
import SEImg from '../../../assets/img/se.png';
import ShippingCompImg from '../../../assets/img/shipping_comp.jpg';
import TyingVinesImg from '../../../assets/img/tying_vines.png';
import UkrnaftaImg from '../../../assets/img/ukrnafta.png';
import WalkWithMeImg from '../../../assets/img/walk_with_me.png';
import WWMIG from '../../../assets/img/partners_logos/wwg_small.png';
import OperationChargeImg from '../../../assets/img/operation_charge.png';
import BridgeOfKindness from '../../../assets/img/bridge_of_kindness.png';
import VolonterRyadnina from '../../../assets/img/volonter_ryadnina_full.jpg'
import BudMallImg from '../../../assets/img/budmall_partner_icon.jpg'
import OkkoImg from '../../../assets/img/okko_logo.jpeg'
import OnePlusOne from '../../../assets/img/partners_logos/1plus1-logo.png'
import MetalHolding from '../../../assets/img/metalHolding.jpg'
import SolidarityImg from '../../../assets/solidarity-charity-fund-logo.png'

import Avenir from '../../../assets/img/partners_logos/avenir-logo.png'
import MiaMed from '../../../assets/img/partners_logos/mia-med-logo.png'
import Stalkon from '../../../assets/img/partners_logos/stalkon-logo.png'
import styles from './index.less';

const { text } = process.env.CONFIG_UI

const langCollection = text?.partners

// const langCollection = {
//   UA: {
//     h2: 'ПАРТНЕРИ'
//   },
//   EN: {
//     h2: 'PARTNERS'
//   },
// };

const Partners = ({ isMobile, lang }) => {
  const item = (image, url, key, wideImg) => {
    const partnersListItemLinkStyles = classNames(
      styles.partnersListItemLink,
      {[styles.partnersListItemLinkWide]: wideImg}
    )

    return (
      <div className={styles.partnersListItem}>
        <a href={url} target="_blank" rel="noreferrer" className={partnersListItemLinkStyles}>
          <img key={key} alt={key} src={image} style={{ width: '100%' }} className={styles.partnersListItemImg} />
        </a>
      </div>
    )
  }

  // Плюси
  // Леруа
  // Шнайдер
  // Екстрим
  // Сталкон
  // Авенір
  // Міст добра
  // Міа мед

  return (
    <section id="partners" className={styles.partners}>
      <div className={styles.partnersWrap}>
        <h2 className={styles.partnersTitle}>{langCollection[`${lang}`].h2}</h2>
        <div className={styles.partnersList}>
          {item(WWMIG, 'https://walkwithme.global/', 'Walk With Me')}
          {item(DiamontBankImg, 'https://ir.diamondbackenergy.com/', 'Diamon Bank', true)}
          {item(OnePlusOne, 'https://1plus1.ua/', '1 + 1')}
          {/* {item(LRMRImg, 'https://lmsolidarity.com.ua/', 'Leroy Merlin')} */}
          {item(SolidarityImg, 'https://solidarityfoundation.com.ua/', 'SolidarityImg')}
          {item(SEImg, 'https://www.se.com/ua/uk/', 'Schneider Electric', true)}
          {item(ExtremeLTDImg, 'https://extremeltd.ua/', 'Extreme LTD', true)}
          {item(Stalkon, 'https://pro.stalkon.com.ua/', 'Stalkon', true)}
          {item(TyingVinesImg, 'https://tyingvines.org/', 'Tying Vines', true)}
          {item(IcrossCanadaImg, 'https://www.icrosscanada.com/', 'Icross Canada')}
          {item(ShippingCompImg, 'https://www.crwarehouse.ca/', 'Shipping Compassion')}
          {item(Avenir, 'https://avenir-franco-ukrainien.org/', 'Avenir', true)}
          {item(BridgeOfKindness, '#', 'Bridge Of Kindness', true)}
          {item(MiaMed, 'https://miamed.company/', 'MiaMed', true)}
          {item(VolonterRyadnina, '#', 'Volonter Ryadnina Sergii')}

          {/* {item(DiamontBankImg, 'https://ir.diamondbackenergy.com/', 'Diamon Bank', true)} */}
          {/* {item(WalkWithMeImg, 'https://walkwithme.global/', 'Walk With Me')} */}
          {/* {item(TyingVinesImg, 'https://tyingvines.org/', 'Tying Vines', true)} */}
          {/* {item(MedeximImg, 'https://medexim.ua/', 'Med Exim')} */}
          {/* {item(OkkoImg, 'https://www.okko.ua/', 'Okko')} */}
          {/* {item(UkrnaftaImg, 'https://www.ukrnafta.com/', 'Ukrnafta', true)} */}
          {/* {item(OperationChargeImg, 'https://operation-change.org/', 'Operation Charge', true)} */}
          {/* {item(FirstMemImg, 'https://t.me/privatnamemarnya', 'First Memarnia')} */}
          {/* {item(BudMallImg, 'https://budmall.center/', 'Budmall', true)} */}
          {/* {item(MetalHolding, 'https://metal-holding.ua/lvov/', 'Metal Holding', true)} */}
          {/* {item(VolonterRyadnina, '#', 'Volonter Ryadnina Sergii')} */}
          {/* {item(ShippingCompImg, 'https://www.crwarehouse.ca/', 'Shipping Compassion')}
          {item(IcrossCanadaImg, 'https://www.icrosscanada.com/', 'Icross Canada')} */}
        </div>
      </div>
    </section>
  );
}

Partners.propTypes = {
  isMobile: PropTypes.bool,
  lang: PropTypes.string,
};

const mapStateToProps = (state) => ({
  // lang: state.application.lang,
  isMobile: state.application.isMobile
})

export default connect(mapStateToProps, null)(Partners)
