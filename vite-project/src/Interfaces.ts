
    export interface itemsProps{
    content : string;
    path    : string;
    }
    export interface NavBarProps {
    logo? : string;
    list  : Array<itemsProps>;
    }
    export interface AboutCardsProps{
        title : string;
        icon  : string;
        describtion : string;
    }
    export interface TeachersProps{
        name : string;
        img  : string;
        qualification:string;
        describtion:string;
    }
    export interface SubjectCardProps{
        img : string;
        title : string;
        text : string;
    }
    export interface HistoryLineItem{
  year: string;
  img: string;
  title:string;
  desc: string;
}
export interface HistoryProps{
    HistoryLines : HistoryLineItem[];
}