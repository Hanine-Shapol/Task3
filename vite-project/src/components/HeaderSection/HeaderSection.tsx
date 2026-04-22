import './HeaderSection.css'
interface HeaderSectionprops{
    hedLogo :string;
    subtitle:string;
    mainTitle:string
    hedSec :string;
}
const HeaderSection = ({hedLogo , subtitle , mainTitle , hedSec}:HeaderSectionprops) => {
  return (
    <div className='HeaderSec'>
        <div className="HeaderContent">
            <img src={hedLogo} alt="" className='hedlogo' />
        <div className="Titles">
            <h3 className='subtitle'>{subtitle}</h3>
            <h1 className='mainTitle'>{mainTitle}</h1>
        </div>
            <p className='hedSec'>{hedSec}</p>
        </div>
    </div>
  )
}
export default HeaderSection
