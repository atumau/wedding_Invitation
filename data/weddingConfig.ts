export interface CouplePhoto {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  objectPosition: string;
  blurDataURL: string;
  caption: string;
}

export const weddingPhotos: CouplePhoto[] = [
  {
    id: 'embrace',
    src: '/images/couple-embrace.jpg',
    alt: 'Khushi and Ashutosh in a joyful close embrace',
    width: 900,
    height: 1200,
    objectPosition: '50% 20%',
    blurDataURL:
      'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAA8KCw0LCQ8NDA0REA8RFiUYFhQUFi0gIhslNS84NzQvNDM7QlVIOz9QPzM0SmRLUFdaX2BfOUdob2dcblVdX1v/2wBDARARERYTFisYGCtbPTQ9W1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1v/wAARCAAVABADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDnYjGDl1dvkwAgycj2pkl01uiSyWuEcBkKyA1v2mi3NrFOwmhaSSMIuFJC+prH1TSbi10xXeVbiGKTh19OnI7YP86jn1sjqm3dtM6eW8ls7VIwQ+3MYJHYjNc/bnztJ1ctk/OJOT6giiis4a3HUSR//9k=',
    caption: 'Bound by grace & endless warmth',
  },
  {
    id: 'tender',
    src: '/images/couple-tender.jpg',
    alt: 'Ashutosh and Khushi sharing a serene moment together',
    width: 900,
    height: 1200,
    objectPosition: '50% 18%',
    blurDataURL:
      'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAA8KCw0LCQ8NDA0REA8RFiUYFhQUFi0gIhslNS84NzQvNDM7QlVIOz9QPzM0SmRLUFdaX2BfOUdob2dcblVdX1v/2wBDARARERYTFisYGCtbPTQ9W1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1v/wAARCAAVABADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDkrQSXzsLeMKFGTvOcD0olieMI0iFY5hlXPQ+3503TbWSa8jgt3KNKcFs9B3NdPPovmaYlobp3VDlHKjIH071Dk4s3V5Kxj+G1Bv2bvs2j2ycV0k1/JbhIwNxVCNx79qKKzqOzNKaTP//Z',
    caption: 'A quiet promise before forever',
  },
  {
    id: 'classic',
    src: '/images/couple-classic.jpg',
    alt: 'Ashutosh and Khushi dressed in celebratory attire with floral garlands',
    width: 900,
    height: 1200,
    objectPosition: '50% 18%',
    blurDataURL:
      'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAA8KCw0LCQ8NDA0REA8RFiUYFhQUFi0gIhslNS84NzQvNDM7QlVIOz9QPzM0SmRLUFdaX2BfOUdob2dcblVdX1v/2wBDARARERYTFisYGCtbPTQ9W1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1v/wAARCAAVABADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwC/qA0y0kg3Wgneb52CDlVA689B7VQt4/t2qXNtDHb/ALtmZQDtYqeOf5+1Pls7H7GTc/JvxG0oJz2OM56dK5XT7Y3N7CiXIjkdztcZLAjnOPfFZKO7NWjvGs43m+bBG3fgrnmuI09BH4niiU/duGUH86KKtbMJH//Z',
    caption: 'Garlands of love & family pride',
  },
  {
    id: 'varmala',
    src: '/images/couple-varmala.jpg',
    alt: 'Ashutosh placing the floral varmala garland on Khushi',
    width: 900,
    height: 1200,
    objectPosition: '50% 22%',
    blurDataURL:
      'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAA8KCw0LCQ8NDA0REA8RFiUYFhQUFi0gIhslNS84NzQvNDM7QlVIOz9QPzM0SmRLUFdaX2BfOUdob2dcblVdX1v/2wBDARARERYTFisYGCtbPTQ9W1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1v/wAARCAAVABADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwB0lrcadeLZxyvloTIxXGAOgOD16UwPHmS3vYdxDDDgAYH0qy1zfSWj3k0B8yXLZDYK9lGD2wP1rBVbm/8AEdtZSSq2JQC4UKfU5x1OOKzSurGr03O6uYvNLpnaHjI4HTivP9KDHxWv7xwVmdgwPORmiitIiqdT/9k=',
    caption: 'A ritual of lifelong devotion',
  },
  {
    id: 'garlands',
    src: '/images/couple-garlands.jpg',
    alt: 'Ashutosh and Khushi smiling under floral garlands',
    width: 900,
    height: 1200,
    objectPosition: '50% 24%',
    blurDataURL:
      'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAA8KCw0LCQ8NDA0REA8RFiUYFhQUFi0gIhslNS84NzQvNDM7QlVIOz9QPzM0SmRLUFdaX2BfOUdob2dcblVdX1v/2wBDARARERYTFisYGCtbPTQ9W1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1v/wAARCAAVABADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwC1qWk2doiTyz4DuACygk8e3X1rJRjZ3+2JSDtwSV4H0zV6JUu0Vbt5BLtOwI33QRzgjjp/OseTUJYZhcSO0z+WqEPyXAlII/75GKyS0sa6o7B7dEslaMBMqBgDoDxXEeZK2sC2DBVW96he4HX/AOtRRVLcdTY//9k=',
    caption: 'Surrounded by roses and blessings',
  },
  {
    id: 'arch',
    src: '/images/couple-arch.jpg',
    alt: 'Ashutosh and Khushi standing beneath glowing floral arches',
    width: 900,
    height: 1200,
    objectPosition: '50% 15%',
    blurDataURL:
      'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAA8KCw0LCQ8NDA0REA8RFiUYFhQUFi0gIhslNS84NzQvNDM7QlVIOz9QPzM0SmRLUFdaX2BfOUdob2dcblVdX1v/2wBDARARERYTFisYGCtbPTQ9W1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1v/wAARCAAVABADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwCxcJpkdt/oNt9pkTG5sHAXByeOvcVl2UiX9zKLKUGRCdqFdrNHkcj1x+dbVjZvFGR5u0y4JdD2xnIrnNCaWC4uVCkyW8y4PQjlhn9azSNNkdw0arGpwOUHH4V5/qTLb+ILgiNWDBTg9jjrRRT6Gj3R/9k=',
    caption: 'Written in golden light',
  },
  {
    id: 'evening',
    src: '/images/couple-evening.jpg',
    alt: 'Ashutosh and Khushi gazing warmly at each other in evening celebration wear',
    width: 900,
    height: 1600,
    objectPosition: '50% 18%',
    blurDataURL:
      'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAA8KCw0LCQ8NDA0REA8RFiUYFhQUFi0gIhslNS84NzQvNDM7QlVIOz9QPzM0SmRLUFdaX2BfOUdob2dcblVdX1v/2wBDARARERYTFisYGCtbPTQ9W1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1v/wAARCAAcABADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwCrqkhk8+NUwsYUGQkAZI6VmbZpZ4Y1AdmIB4yTn3HsK6DU9Ouh4RcTIvmq5mIXqoznH5Vy9jMYJRKFD8ZVUbnP9Klam7VkemuYpl2uMpIpVlPQgjpXFTaJdWjywxCOW3XIQbRuK5yOf511kduuFXe+MA9enFStbR8DnqO9Y8z6G0eW/vK5/9k=',
    caption: 'Every glance tells a story',
  },
];

export const dulhaPortrait: CouplePhoto = {
  id: 'dulha-solo',
  src: '/images/dulha-portrait.jpg',
  alt: 'Ashutosh Gupta, the groom, in a deep plum bandhgala sherwani',
  width: 900,
  height: 1205,
  objectPosition: '50% 18%',
  blurDataURL:
    'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAA8KCw0LCQ8NDA0REA8RFiUYFhQUFi0gIhslNS84NzQvNDM7QlVIOz9QPzM0SmRLUFdaX2BfOUdob2dcblVdX1v/2wBDARARERYTFisYGCtbPTQ9W1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1v/wAARCAAVABADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDmbdQJYRGyzNhlRdpwBnksO2ASKt7pbiQ2t0weVB8jc4I55B9eT+mKywdrlkJU9Rzk9uc1PbXstu43PlWbk4AP4HFY8jSujVu5UU/vCB0AFJI7blXPGelFFbEn/9k=',
  caption: 'Chiranjeev Ashutosh Gupta',
};

export const dulhanPortrait: CouplePhoto = {
  id: 'dulhan-solo',
  src: '/images/dulhan-portrait.jpg',
  alt: 'Khushi Gupta, the bride, in blush crystal-embroidered lehenga',
  width: 900,
  height: 1205,
  objectPosition: '50% 18%',
  blurDataURL:
    'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAA8KCw0LCQ8NDA0REA8RFiUYFhQUFi0gIhslNS84NzQvNDM7QlVIOz9QPzM0SmRLUFdaX2BfOUdob2dcblVdX1v/2wBDARARERYTFisYGCtbPTQ9W1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1v/wAARCAAVABADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDlZF+yTxW9vEjTPjJIyfakuLTfM8E0Sw3UfPB+V609F02XUJ/7ReYRFZQVCrknb1+g7VJrOmvBcm/Nxu2uCUYYwvTr6Vjexva5o+HFaHTrMo/+tiOeO+c5pNYBuPNjdvlS3YdOtFFJ7miS5T//2Q==',
  caption: 'Ayushmati Kumari Khushi Gupta',
};

export const wedding = {
  couple: {
    headline: 'Ashutosh Gupta & Khushi Gupta',
    shortNames: 'Ashutosh & Khushi',
    monogram: 'A & K',
    groom: 'Chiranjeev Ashutosh Gupta',
    bride: 'Ayushmati Kumari Khushi Gupta',
    groomParents: 'Smt. Malti Gupta & Shri Jagat Gupta',
    brideParents: 'Smt. Rekha Devi & Shri Radheshyam Sahu',
    groomGrandparents: 'Late Shanti Devi & Shri Shyam Lal Gupta',
    groomAddress: 'Mansurabad, Prayagraj',
    brideAddress: 'Adampur (Teliyarganj), Pratapgarh',
    bios: [
      'Beloved son of the Gupta family, from Mansurabad, Prayagraj.',
      'Beloved daughter of the Sahu family, from Adampur, Pratapgarh.',
    ],
  },
  blessing: 'Shri Ganeshaya Namah',
  shloka:
    'Vakratunda Mahakaya Suryakoti Samaprabha, Nirvighnam Kuru Me Deva Sarvakaryeshu Sarvada',
  verse:
    'Samay alp hai, karya adhik hai, swayam nahin mil paya; Param snehi tumhein bulane, main patra roop bankar aaya.',
  invitation:
    'By the immense grace of the Almighty, your gracious presence is respectfully requested on the auspicious occasion of the wedding of Ashutosh Gupta and Khushi Gupta. Please attend and bless the bride and groom.',
  timezone: 'Asia/Kolkata',
  dateRange: 'December 4 — 6, 2026',
  city: 'Prayagraj, Uttar Pradesh',
  baraatTargetISO: '2026-12-05T18:00:00+05:30',
  venue: {
    name: 'Prem Vatika',
    address: 'Bypass, Samhai, Mansurabad, Prayagraj',
    baraatStart: 'Riddhi Furniture (6:00 PM IST · Dec 5)',
    mapsUrl: 'https://maps.google.com/?q=25.5863619,81.677742',
    latitude: 25.586362,
    longitude: 81.677742,
  },
  events: [
    {
      id: 'matri-pujan',
      name: 'Matri Pujan',
      day: 'Friday',
      date: '2026-12-04',
      start: '11:00',
      end: 'TODO_TIME',
      venue: 'TODO_CONFIRM_VENUE',
      dressCode: 'Traditional festive attire',
      description: 'An auspicious family prayer and blessings at 11:00 AM IST.',
    },
    {
      id: 'baraat',
      name: 'Baraat Prasthan',
      day: 'Saturday',
      date: '2026-12-05',
      start: '18:00',
      end: 'TODO_TIME',
      venue: 'Riddhi Furniture → Prem Vatika, Bypass, Samhai, Mansurabad, Prayagraj',
      dressCode: 'Festive Indian attire',
      description: 'The baraat departs from the residence at Riddhi Furniture at 6:00 PM IST.',
    },
    {
      id: 'bahu-aagman',
      name: 'Bahu Aagman',
      day: 'Sunday',
      date: '2026-12-06',
      start: '09:00',
      end: 'TODO_TIME',
      venue: 'Prem Vatika, Bypass, Samhai, Mansurabad, Prayagraj',
      dressCode: 'Traditional festive attire',
      description: 'Welcome the bride into her new home at 9:00 AM IST.',
    },
  ],
  photos: weddingPhotos,
  heroPhoto: weddingPhotos[0],
  groomPortrait: dulhaPortrait,
  bridePortrait: dulhanPortrait,
  music: '/audio/aaj-se-teri.mp3',
  musicTitle: 'Aaj Se Teri',
  thankYou:
    'Thank you for being part of our celebration. Your blessings mean the world to us.',
} as const;

export type WeddingEvent = (typeof wedding.events)[number];

function formatIst12h(hhmm: string): string {
  const [rawH, rawM] = hhmm.split(':').map(Number);
  const h = Number.isFinite(rawH) ? rawH : 0;
  const m = Number.isFinite(rawM) ? rawM : 0;
  const period = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, '0')} ${period}`;
}

export function formatEventTime(event: WeddingEvent): string {
  const start: string = event.start;
  const end: string = event.end;
  if (start === 'TODO_TIME') return 'Timing to be announced';
  if (end === 'TODO_TIME') return `${formatIst12h(start)} IST`;
  return `${formatIst12h(start)} – ${formatIst12h(end)} IST`;
}

export function formatEventVenue(event: WeddingEvent): string {
  if (event.venue === 'TODO_CONFIRM_VENUE') {
    return `${wedding.couple.groomAddress} · Venue to be confirmed`;
  }
  return event.venue;
}

export function getVenueMapsUrl(): string {
  if (wedding.venue.mapsUrl.startsWith('http')) return wedding.venue.mapsUrl;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${wedding.venue.name}, ${wedding.venue.address}`
  )}`;
}

export function getVenueEmbedMapUrl(): string {
  return 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3598.558183190858!2d81.67774197361273!3d25.58636191583151!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399ad19a4f3aa01d%3A0xb3e4fd9eeb4aa2d8!2sPrem%20Vatika%20gest%20house!5e0!3m2!1sen!2sin!4v1796237888118!5m2!1sen!2sin';
}

export function getVenueDirectionsUrl(): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${wedding.venue.latitude},${wedding.venue.longitude}`;
}

/**
 * Shuffles the 7 couple photos into non-repeating slots across invitation sections
 * using Fisher-Yates so every section showcases a fresh, unrepeated photo.
 */
export function distributeSectionPhotos(seed = false): CouplePhoto[] {
  const pool = [...weddingPhotos];
  if (!seed) return pool;
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool;
}
